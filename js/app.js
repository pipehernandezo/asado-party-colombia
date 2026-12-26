/* ==========================================================================
   ASADO PARTY — Edición Colombia | Lógica Principal SPA (100% Local & Offline)
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.ASADO_DATA;
  const AUDIO = window.ASADO_AUDIO;
  const STORAGE_KEY = 'asado_party_co_state_v1';

  /* ------------------------------------------------------------------------
     ESTADO GLOBAL Y PERSISTENCIA
     ------------------------------------------------------------------------ */
  function createDefaultState() {
    return {
      teams: DATA.defaultTeams.map((t) => ({ ...t })),
      mode: 'tranqui', // 'tranqui' | 'spicy'
      muted: false,
      triviaCategory: 'Todas',
      decks: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      if (Array.isArray(parsed.teams) && parsed.teams.length >= 2 && parsed.teams.length <= 6) {
        base.teams = parsed.teams;
      }
      if (parsed.mode === 'spicy' || parsed.mode === 'tranqui') {
        base.mode = parsed.mode;
      }
      base.muted = Boolean(parsed.muted);
      if (typeof parsed.triviaCategory === 'string') {
        base.triviaCategory = parsed.triviaCategory;
      }
      if (parsed.decks && typeof parsed.decks === 'object') {
        base.decks = parsed.decks;
      }
      return base;
    } catch (_) {
      return createDefaultState();
    }
  }

  let state = loadState();
  AUDIO.setMuted(state.muted);

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     ESTADO VOLÁTIL DE LA PANTALLA ACTUAL Y TEMPORIZADORES
     ------------------------------------------------------------------------ */
  let currentGame = null; // null = menú principal, o id del juego
  let gameSession = {}; // estado de la tarjeta activa (revelada, opción elegida, etc.)
  let activeIntervals = [];
  let activeTimeouts = [];
  let activeRafs = [];

  function clearAllTimers() {
    activeIntervals.forEach((id) => clearInterval(id));
    activeTimeouts.forEach((id) => clearTimeout(id));
    activeRafs.forEach((id) => cancelAnimationFrame(id));
    activeIntervals = [];
    activeTimeouts = [];
    activeRafs = [];
  }

  function registerInterval(fn, ms) {
    const id = setInterval(fn, ms);
    activeIntervals.push(id);
    return id;
  }

  function registerTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    activeTimeouts.push(id);
    return id;
  }

  /* ------------------------------------------------------------------------
     UTILIDADES: ESCAPE HTML, SHUFFLE ANTI-REPETICIÓN, TOAST
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(arr, avoidFirstValue = null) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (avoidFirstValue !== null && copy.length > 1 && copy[0] === avoidFirstValue) {
      [copy[0], copy[1]] = [copy[1], copy[0]];
    }
    return copy;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     GESTIÓN DE MAZOS ANTI-REPETICIÓN POR JUEGO
     ------------------------------------------------------------------------ */
  function getPoolForGame(gameId) {
    switch (gameId) {
      case 'trivia': {
        if (state.triviaCategory === 'Todas') return DATA.trivia;
        return DATA.trivia.filter((q) => q.category === state.triviaCategory);
      }
      case 'closer':
        return DATA.closer;
      case 'bomb':
        return DATA.bomb;
      case 'likely':
        return DATA.likely.filter((c) => (state.mode === 'spicy' ? c.spicy : !c.spicy));
      case 'never':
        return DATA.never.filter((c) => (state.mode === 'spicy' ? c.spicy : !c.spicy));
      case 'taboo':
        return DATA.taboo;
      case 'truefalse':
        return DATA.truefalse;
      case 'sing':
        return DATA.sing;
      case 'chaos':
        return state.mode === 'spicy'
          ? DATA.chaos
          : DATA.chaos.filter((c) => !c.spicy);
      default:
        return [];
    }
  }

  function getDeckKey(gameId) {
    if (gameId === 'trivia') return `trivia:${state.triviaCategory}`;
    if (gameId === 'likely' || gameId === 'never' || gameId === 'chaos') {
      return `${gameId}:${state.mode}`;
    }
    return gameId;
  }

  function ensureDeck(gameId) {
    const pool = getPoolForGame(gameId);
    const key = getDeckKey(gameId);
    let deck = state.decks[key];
    if (!deck || !Array.isArray(deck.order) || deck.order.length !== pool.length) {
      const indices = pool.map((_, i) => i);
      deck = {
        order: shuffleArray(indices),
        index: 0
      };
      state.decks[key] = deck;
      saveState();
    }
    if (deck.index < 0 || deck.index >= deck.order.length) {
      deck.index = 0;
    }
    return { pool, deck, key };
  }

  function getCurrentCard(gameId) {
    const { pool, deck } = ensureDeck(gameId);
    if (!pool.length) return { item: null, position: 0, total: 0 };
    const idx = deck.order[deck.index];
    return {
      item: pool[idx],
      position: deck.index + 1,
      total: pool.length
    };
  }

  function advanceDeck(gameId) {
    const { pool, deck } = ensureDeck(gameId);
    if (!pool.length) return;
    const prevCardIndex = deck.order[deck.index];
    if (deck.index + 1 >= deck.order.length) {
      deck.order = shuffleArray(pool.map((_, i) => i), prevCardIndex);
      deck.index = 0;
      showToast('🔀 ¡Completaron el mazo! Barajando tarjetas nuevas...');
    } else {
      deck.index += 1;
    }
    saveState();
  }

  /* ------------------------------------------------------------------------
     RENDER DE LA BARRA SUPERIOR (MODO, SONIDO, MARCADOR)
     ------------------------------------------------------------------------ */
  function renderTopBar() {
    // Intensidad
    document.body.classList.toggle('mode-spicy', state.mode === 'spicy');
    const btnTranqui = document.getElementById('btn-mode-tranqui');
    const btnSpicy = document.getElementById('btn-mode-spicy');
    btnTranqui.className = 'intensity-opt' + (state.mode === 'tranqui' ? ' active-tranqui' : '');
    btnSpicy.className = 'intensity-opt' + (state.mode === 'spicy' ? ' active-spicy' : '');

    // Sonido
    const btnMute = document.getElementById('btn-mute');
    const muteIcon = document.getElementById('mute-icon');
    const muteLabel = document.getElementById('mute-label');
    btnMute.classList.toggle('is-muted', state.muted);
    muteIcon.textContent = state.muted ? '🔇' : '🔊';
    muteLabel.textContent = state.muted ? 'Silencio' : 'Sonido';

    // Marcador de equipos
    const strip = document.getElementById('scoreboard-strip');
    const maxScore = Math.max(...state.teams.map((t) => t.score));
    strip.innerHTML = state.teams
      .map((team) => {
        const isLeader = maxScore > 0 && team.score === maxScore;
        return `
          <div class="team-pill ${isLeader ? 'is-leader' : ''}" style="--team-color:${escapeHtml(team.color)}" data-team-id="${escapeHtml(team.id)}">
            <div class="team-info">
              <span class="team-emoji" aria-hidden="true">${escapeHtml(team.emoji)}</span>
              <span class="team-name" title="${escapeHtml(team.name)}">${escapeHtml(team.name)}</span>
            </div>
            <div class="team-score-controls">
              <button type="button" class="score-btn minus" data-score-delta="-1" data-team-id="${escapeHtml(team.id)}" aria-label="Restar punto a ${escapeHtml(team.name)}">−</button>
              <span class="team-score-val">${team.score}</span>
              <button type="button" class="score-btn plus" data-score-delta="1" data-team-id="${escapeHtml(team.id)}" aria-label="Sumar punto a ${escapeHtml(team.name)}">+</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function adjustTeamScore(teamId, delta) {
    const team = state.teams.find((t) => t.id === teamId);
    if (!team) return;
    team.score = Math.max(0, team.score + delta);
    saveState();
    renderTopBar();
    if (delta > 0) {
      AUDIO.chime();
    } else {
      AUDIO.click();
    }
  }

  /* ------------------------------------------------------------------------
     MENÚ PRINCIPAL (9 TARJETAS)
     ------------------------------------------------------------------------ */
  function renderMenu() {
    clearAllTimers();
    currentGame = null;
    gameSession = {};
    const stage = document.getElementById('main-stage');

    const modeBanner =
      state.mode === 'spicy'
        ? '🌶️ Modo <strong>Picante / Solo Adultos</strong> activo — ¡se desbloquean los chismes de oficina y confesiones sin filtro!'
        : '🟢 Modo <strong>Familiar / Tranqui</strong> activo — apto para todo público. Cambia a 🌶️ Picante más tarde.';

    const cardsHtml = DATA.games
      .map((g) => {
        const { position, total } = getCurrentCard(g.id);
        return `
          <button type="button" class="game-card" style="--card-accent:${g.accent}" data-open-game="${g.id}">
            <div class="game-card-top">
              <span class="game-card-icon" aria-hidden="true">${g.icon}</span>
              <span class="game-card-badge">${escapeHtml(g.badge)}</span>
            </div>
            <div>
              <h2 class="game-card-title">${escapeHtml(g.title)}</h2>
              <p class="game-card-sub">${escapeHtml(g.subtitle)}</p>
            </div>
            <div class="game-card-progress">
              <span>Tarjeta ${position} / ${total}</span>
              <span>Jugar →</span>
            </div>
          </button>
        `;
      })
      .join('');

    stage.innerHTML = `
      <section class="hero-banner">
        <h1 class="hero-title">🔥 ASADO PARTY — Edición Colombia</h1>
        <p class="hero-desc">${modeBanner}</p>
        <div class="hero-shortcuts">
          <span>Atajos anfitrión:</span>
          <span><span class="kbd">Espacio</span> Siguiente tarjeta</span>
          <span><span class="kbd">R</span> Revelar respuesta</span>
          <span><span class="kbd">M</span> Silenciar</span>
        </div>
      </section>
      <section class="games-grid" aria-label="Modos de juego">
        ${cardsHtml}
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     ENROUTER DE JUEGOS
     ------------------------------------------------------------------------ */
  function openGame(gameId, resetSession = true) {
    clearAllTimers();
    currentGame = gameId;
    if (resetSession) {
      gameSession = {};
    }
    const meta = DATA.games.find((g) => g.id === gameId);
    if (!meta) {
      renderMenu();
      return;
    }

    switch (gameId) {
      case 'trivia': renderTrivia(meta); break;
      case 'closer': renderCloser(meta); break;
      case 'bomb': renderBomb(meta); break;
      case 'likely': renderLikely(meta); break;
      case 'never': renderNever(meta); break;
      case 'taboo': renderTaboo(meta); break;
      case 'truefalse': renderTrueFalse(meta); break;
      case 'sing': renderSing(meta); break;
      case 'chaos': renderChaos(meta); break;
      default: renderMenu();
    }
  }

  function renderGameShell(meta, counterText, innerHtml, extraTopHtml = '') {
    const stage = document.getElementById('main-stage');
    stage.innerHTML = `
      <section class="game-screen">
        <div class="game-header-bar">
          <button type="button" class="back-btn" id="btn-back-menu">← Menú</button>
          <div class="game-title-cluster">
            <span style="font-size:1.8rem;" aria-hidden="true">${meta.icon}</span>
            <h2>${escapeHtml(meta.title)}</h2>
          </div>
          <span class="deck-counter">${escapeHtml(counterText)}</span>
        </div>

        <div class="rule-strip">${escapeHtml(meta.rule)}</div>
        ${extraTopHtml}
        ${innerHtml}
        <div class="drink-footer">${escapeHtml(meta.drinkRule)}</div>
      </section>
    `;

    document.getElementById('btn-back-menu').addEventListener('click', () => {
      AUDIO.click();
      renderMenu();
    });
  }

  /* ------------------------------------------------------------------------
     1. TRIVIA CRIOLLA (20s + Categorías + Opciones + Dato Curioso)
     ------------------------------------------------------------------------ */
  function renderTrivia(meta) {
    const categories = ['Todas', 'Cultura Colombiana', 'Música', 'TV/Novelas', 'Deportes', 'Cultura General'];
    const { item, position, total } = getCurrentCard('trivia');

    const chipsHtml = `
      <div class="filter-chips" role="tablist" aria-label="Categorías de trivia">
        ${categories
          .map(
            (cat) => `
            <button type="button" class="chip-btn ${state.triviaCategory === cat ? 'active' : ''}" data-trivia-cat="${escapeHtml(cat)}">
              ${escapeHtml(cat)}
            </button>
          `
          )
          .join('')}
      </div>
    `;

    const letters = ['A', 'B', 'C', 'D'];
    const revealed = Boolean(gameSession.revealed);
    const chosen = typeof gameSession.chosen === 'number' ? gameSession.chosen : null;

    const optionsHtml = item.options
      .map((opt, idx) => {
        let cls = 'option-btn';
        if (revealed) {
          if (idx === item.answer) cls += ' is-correct';
          else if (idx === chosen) cls += ' is-wrong';
          else cls += ' is-dimmed';
        }
        return `
          <button type="button" class="${cls}" data-trivia-opt="${idx}" ${revealed ? 'disabled' : ''}>
            <span class="option-letter">${letters[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join('');

    const innerHtml = `
      <div class="stage-card">
        <span class="card-kicker">🇨🇴 ${escapeHtml(item.category)}</span>
        <div class="timer-box">
          <div class="timer-top">
            <span>⏱️ Tiempo</span>
            <span class="timer-digits" id="trivia-timer-digits">20s</span>
          </div>
          <div class="timer-track"><div class="timer-fill" id="trivia-timer-fill"></div></div>
        </div>
        <h3 class="big-prompt">${escapeHtml(item.question)}</h3>
        <div class="options-grid">${optionsHtml}</div>
        ${
          revealed
            ? `<div class="reveal-box">
                <div style="font-weight:900;font-size:1.15rem;color:var(--safe);">✅ Respuesta correcta: ${letters[item.answer]} — ${escapeHtml(item.options[item.answer])}</div>
                <p class="reveal-text">💡 ${escapeHtml(item.fact)}</p>
              </div>`
            : ''
        }
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-turq" id="btn-trivia-timer">⏱️ Iniciar 20s</button>
        <button type="button" class="btn btn-gold" id="btn-reveal" ${revealed ? 'disabled' : ''}>👀 Revelar (R)</button>
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">Siguiente tarjeta →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml, chipsHtml);

    // Timer state
    let timeLeft = 20;
    let running = false;
    let timerId = null;

    const digitsEl = document.getElementById('trivia-timer-digits');
    const fillEl = document.getElementById('trivia-timer-fill');
    const timerBtn = document.getElementById('btn-trivia-timer');

    function updateTimerUI() {
      digitsEl.textContent = `${timeLeft}s`;
      fillEl.style.width = `${(timeLeft / 20) * 100}%`;
      digitsEl.classList.toggle('warn', timeLeft <= 10 && timeLeft > 5);
      digitsEl.classList.toggle('danger', timeLeft <= 5);
      fillEl.classList.toggle('danger', timeLeft <= 5);
    }

    function stopTriviaTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      running = false;
      if (timerBtn) timerBtn.textContent = timeLeft === 0 ? '🔄 Reiniciar 20s' : '⏱️ Reanudar';
    }

    timerBtn.addEventListener('click', () => {
      if (running) {
        stopTriviaTimer();
        AUDIO.click();
        return;
      }
      if (timeLeft <= 0) timeLeft = 20;
      running = true;
      timerBtn.textContent = '⏸️ Pausar';
      AUDIO.beep(580, 0.08);
      updateTimerUI();
      timerId = registerInterval(() => {
        timeLeft -= 1;
        updateTimerUI();
        if (timeLeft <= 5 && timeLeft > 0) {
          AUDIO.beep(880, 0.09);
        }
        if (timeLeft <= 0) {
          stopTriviaTimer();
          AUDIO.buzzer();
          showToast('⏰ ¡Se acabó el tiempo!');
        }
      }, 1000);
    });

    // Click categoría
    document.querySelectorAll('[data-trivia-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.triviaCategory = btn.getAttribute('data-trivia-cat');
        saveState();
        AUDIO.click();
        openGame('trivia', true);
      });
    });

    // Click opción
    document.querySelectorAll('[data-trivia-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (gameSession.revealed) return;
        const idx = Number(btn.getAttribute('data-trivia-opt'));
        gameSession.chosen = idx;
        gameSession.revealed = true;
        if (idx === item.answer) {
          AUDIO.chime();
        } else {
          AUDIO.buzzer();
        }
        openGame('trivia', false);
      });
    });

    document.getElementById('btn-reveal').addEventListener('click', () => {
      if (gameSession.revealed) return;
      gameSession.revealed = true;
      AUDIO.chime();
      openGame('trivia', false);
    });

    document.getElementById('btn-next-card').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('trivia');
      openGame('trivia', true);
    });
  }

  /* ------------------------------------------------------------------------
     2. ¿MÁS CERCA O MÁS LEJOS? (Estimación con animación de número)
     ------------------------------------------------------------------------ */
  function renderCloser(meta) {
    const { item, position, total } = getCurrentCard('closer');
    const revealed = Boolean(gameSession.revealed);

    const innerHtml = `
      <div class="stage-card">
        <span class="card-kicker">🎯 Estimación Exacta</span>
        <h3 class="big-prompt">${escapeHtml(item.question)}</h3>
        ${
          revealed
            ? `<div class="reveal-box">
                <div class="reveal-number" id="closer-number-anim">${item.answer.toLocaleString('es-CO')}${item.unit ? ' ' + escapeHtml(item.unit) : ''}</div>
                <p class="reveal-text">💡 ${escapeHtml(item.note)}</p>
              </div>`
            : `<p style="margin:0;color:var(--text-muted);font-size:clamp(1rem,1.8vw,1.3rem);font-weight:700;">
                🗣️ Cada equipo dice su número en voz alta antes de revelar...
              </p>`
        }
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-gold btn-xl" id="btn-reveal" ${revealed ? 'disabled' : ''}>🎯 Revelar respuesta (R)</button>
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">Siguiente tarjeta →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    if (revealed && gameSession.justRevealed) {
      gameSession.justRevealed = false;
      const numEl = document.getElementById('closer-number-anim');
      const target = item.answer;
      const start = Math.max(0, Math.floor(target * 0.15));
      const duration = 700;
      const startTime = performance.now();
      function step(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(start + (target - start) * eased);
        if (numEl) {
          numEl.textContent = `${val.toLocaleString('es-CO')}${item.unit ? ' ' + item.unit : ''}`;
        }
        if (t < 1) {
          activeRafs.push(requestAnimationFrame(step));
        }
      }
      activeRafs.push(requestAnimationFrame(step));
    }

    document.getElementById('btn-reveal').addEventListener('click', () => {
      if (gameSession.revealed) return;
      gameSession.revealed = true;
      gameSession.justRevealed = true;
      AUDIO.fanfare();
      openGame('closer', false);
    });

    document.getElementById('btn-next-card').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('closer');
      openGame('closer', true);
    });
  }

  /* ------------------------------------------------------------------------
     3. LA BOMBA DE TIEMPO (15–45s ocultos con tic-tac acelerado + explosión)
     ------------------------------------------------------------------------ */
  function renderBomb(meta) {
    const { item, position, total } = getCurrentCard('bomb');

    const innerHtml = `
      <div class="stage-card">
        <span class="card-kicker">💣 Categoría Rápida</span>
        <h3 class="big-prompt">${escapeHtml(item)}</h3>
        <div class="bomb-stage">
          <div class="bomb-visual" id="bomb-visual" aria-hidden="true">💣</div>
          <div class="bomb-status-text" id="bomb-status">Lista para encender (15 a 45 segundos ocultos)</div>
        </div>
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-danger btn-xl" id="btn-bomb-ignite">🔥 Encender Bomba</button>
        <button type="button" class="btn btn-ghost hidden" id="btn-bomb-stop">⏹️ Desactivar</button>
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">Siguiente categoría →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    let bombActive = false;
    let bombTotalMs = 0;
    let bombEndTime = 0;
    let tickTimeout = null;

    const visualEl = document.getElementById('bomb-visual');
    const statusEl = document.getElementById('bomb-status');
    const igniteBtn = document.getElementById('btn-bomb-ignite');
    const stopBtn = document.getElementById('btn-bomb-stop');

    function stopBomb() {
      bombActive = false;
      if (tickTimeout) clearTimeout(tickTimeout);
      tickTimeout = null;
      visualEl.classList.remove('ticking');
      igniteBtn.classList.remove('hidden');
      stopBtn.classList.add('hidden');
      statusEl.textContent = 'Bomba desactivada. ¡Enciéndela cuando estén listos!';
    }

    function scheduleNextTick() {
      if (!bombActive) return;
      const now = performance.now();
      const remaining = bombEndTime - now;
      if (remaining <= 0) {
        stopBomb();
        AUDIO.explosion();
        const overlay = document.getElementById('explosion-overlay');
        overlay.classList.remove('hidden');
        return;
      }

      const progress = 1 - remaining / bombTotalMs; // 0 -> 1
      const urgency = Math.min(1, Math.max(0, (progress - 0.35) / 0.65));
      AUDIO.bombTick(urgency);

      // Interval shrinks smoothly from ~740ms down to ~115ms near explosion
      const nextDelay = Math.max(115, Math.round(740 - Math.pow(progress, 1.8) * 625));
      visualEl.style.setProperty('--pulse-speed', `${Math.max(0.14, nextDelay / 1000)}s`);

      if (remaining < 6000) {
        statusEl.textContent = '🔥 ¡¡¡YA CASI EXPLOTA, RÁPIDO!!!';
      } else if (progress > 0.5) {
        statusEl.textContent = '⚡ ¡Se está calentando la mecha...!';
      } else {
        statusEl.textContent = '💣 ¡Pasa el turno sin repetir!';
      }

      tickTimeout = registerTimeout(scheduleNextTick, nextDelay);
    }

    igniteBtn.addEventListener('click', () => {
      if (bombActive) return;
      bombActive = true;
      bombTotalMs = (15 + Math.random() * 30) * 1000; // 15s a 45s aleatorio oculto
      bombEndTime = performance.now() + bombTotalMs;
      visualEl.classList.add('ticking');
      igniteBtn.classList.add('hidden');
      stopBtn.classList.remove('hidden');
      scheduleNextTick();
    });

    stopBtn.addEventListener('click', () => {
      AUDIO.click();
      stopBomb();
    });

    document.getElementById('btn-next-card').addEventListener('click', () => {
      stopBomb();
      AUDIO.click();
      advanceDeck('bomb');
      openGame('bomb', true);
    });
  }

  /* ------------------------------------------------------------------------
     4. ¿QUIÉN ES MÁS PROBABLE QUE...? (Votación 3..2..1..¡SEÑALEN!)
     ------------------------------------------------------------------------ */
  function renderLikely(meta) {
    const { item, position, total } = getCurrentCard('likely');
    const isSpicy = state.mode === 'spicy';

    const innerHtml = `
      <div class="stage-card">
        <span class="card-kicker ${isSpicy ? 'is-spicy' : 'is-safe'}">
          ${isSpicy ? '🌶️ Picante / Solo Adultos' : '🟢 Familiar / Tranqui'}
        </span>
        <h3 class="big-prompt">${escapeHtml(item.text)}</h3>
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-gold btn-xl" id="btn-likely-count">👉 3... 2... 1... ¡SEÑALEN!</button>
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">Siguiente tarjeta →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    document.getElementById('btn-likely-count').addEventListener('click', runPointCountdown);
    document.getElementById('btn-next-card').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('likely');
      openGame('likely', true);
    });
  }

  function runPointCountdown() {
    const overlay = document.getElementById('countdown-overlay');
    const content = document.getElementById('countdown-content');
    overlay.classList.remove('hidden');

    const steps = [
      { html: '<div class="countdown-giant">3</div>', sound: () => AUDIO.beep(520, 0.14, 0.22), delay: 0 },
      { html: '<div class="countdown-giant">2</div>', sound: () => AUDIO.beep(660, 0.14, 0.22), delay: 800 },
      { html: '<div class="countdown-giant">1</div>', sound: () => AUDIO.beep(800, 0.14, 0.24), delay: 1600 },
      {
        html: '<div class="countdown-label">👉 ¡SEÑALEN YA! 👈</div><p style="margin-top:14px;font-size:1.3rem;color:#fde68a;font-weight:800;">¡El más señalado toma un sorbo! 🍺</p>',
        sound: () => AUDIO.countdownGo(),
        delay: 2400
      }
    ];

    steps.forEach((s) => {
      registerTimeout(() => {
        content.innerHTML = s.html;
        s.sound();
      }, s.delay);
    });

    registerTimeout(() => {
      overlay.classList.add('hidden');
    }, 4100);
  }

  /* ------------------------------------------------------------------------
     5. YO NUNCA NUNCA (Filtrado estrictamente por Tranqui / Picante)
     ------------------------------------------------------------------------ */
  function renderNever(meta) {
    const { item, position, total } = getCurrentCard('never');
    const isSpicy = state.mode === 'spicy';

    const innerHtml = `
      <div class="stage-card">
        <span class="card-kicker ${isSpicy ? 'is-spicy' : 'is-safe'}">
          ${isSpicy ? '🌶️ Picante · Sin Mentir' : '🟢 Familiar / Tranqui'}
        </span>
        <h3 class="big-prompt">${escapeHtml(item.text)}</h3>
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">🍻 Siguiente tarjeta →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    document.getElementById('btn-next-card').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('never');
      openGame('never', true);
    });
  }

  /* ------------------------------------------------------------------------
     6. DILO SIN DECIRLO — TABÚ 60s (con puntaje de ronda asignable a equipo)
     ------------------------------------------------------------------------ */
  function renderTaboo(meta) {
    if (typeof gameSession.roundScore !== 'number') {
      gameSession.roundScore = 0;
      gameSession.timeLeft = 60;
      gameSession.running = false;
      gameSession.roundEnded = false;
    }

    const { item, position, total } = getCurrentCard('taboo');

    const forbiddenHtml = item.forbidden
      .map((w) => `<div class="taboo-word-pill">🚫 ${escapeHtml(w)}</div>`)
      .join('');

    const awardTeamsHtml = state.teams
      .map(
        (t) => `
        <button type="button" class="award-team-btn" style="--team-color:${escapeHtml(t.color)}" data-award-team="${escapeHtml(t.id)}">
          ${escapeHtml(t.emoji)} +${gameSession.roundScore} a ${escapeHtml(t.name)}
        </button>
      `
      )
      .join('');

    const innerHtml = `
      <div class="stage-card">
        <div class="timer-box">
          <div class="timer-top">
            <span>🗣️ Aciertos ronda: <strong style="color:var(--safe);" id="taboo-round-score">${gameSession.roundScore}</strong></span>
            <span class="timer-digits ${gameSession.timeLeft <= 10 ? 'danger' : ''}" id="taboo-timer-digits">${gameSession.timeLeft}s</span>
          </div>
          <div class="timer-track">
            <div class="timer-fill ${gameSession.timeLeft <= 10 ? 'danger' : ''}" id="taboo-timer-fill" style="width:${(gameSession.timeLeft / 60) * 100}%"></div>
          </div>
        </div>

        ${
          gameSession.roundEnded
            ? `<div class="reveal-box" style="width:100%;">
                <div class="reveal-number">+${gameSession.roundScore} pts</div>
                <p class="reveal-text">⏰ ¡Tiempo terminado! ¿A qué equipo le sumamos estos puntos?</p>
                <div class="award-team-grid" style="margin-top:14px;">${awardTeamsHtml}</div>
                <div style="margin-top:14px;">
                  <button type="button" class="btn btn-ghost" id="btn-taboo-new-round">🔄 Nueva ronda de 60s (sin sumar)</button>
                </div>
              </div>`
            : `
              <h3 class="giant-word">${escapeHtml(item.word)}</h3>
              <div style="font-size:0.9rem;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em;">Palabras prohibidas</div>
              <div class="taboo-forbidden-list">${forbiddenHtml}</div>
            `
        }
      </div>

      ${
        gameSession.roundEnded
          ? ''
          : `
            <div class="action-row">
              <button type="button" class="btn btn-success btn-xl" id="btn-taboo-hit">✅ Acierto (+1)</button>
              <button type="button" class="btn btn-gold btn-xl" id="btn-taboo-pass">⏭️ Pasar</button>
              <button type="button" class="btn btn-danger" id="btn-taboo-foul">🚫 Dijo Tabú</button>
            </div>
            <div class="action-row">
              <button type="button" class="btn btn-turq" id="btn-taboo-toggle">
                ${gameSession.running ? '⏸️ Pausar 60s' : gameSession.timeLeft < 60 ? '▶️ Reanudar' : '⏱️ Iniciar 60s'}
              </button>
              <button type="button" class="btn btn-ghost" id="btn-taboo-finish">🏁 Terminar y sumar puntos</button>
            </div>
          `
      }
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    function startTabooTicker() {
      if (!gameSession.endTime) {
        gameSession.endTime = performance.now() + gameSession.timeLeft * 1000;
      }
      registerInterval(() => {
        if (!gameSession.running) return;
        const remainingSec = Math.max(0, Math.ceil((gameSession.endTime - performance.now()) / 1000));
        if (remainingSec === gameSession.timeLeft) return;
        gameSession.timeLeft = remainingSec;
        const dEl = document.getElementById('taboo-timer-digits');
        const fEl = document.getElementById('taboo-timer-fill');
        if (dEl) {
          dEl.textContent = `${gameSession.timeLeft}s`;
          dEl.classList.toggle('danger', gameSession.timeLeft <= 10);
        }
        if (fEl) {
          fEl.style.width = `${(gameSession.timeLeft / 60) * 100}%`;
          fEl.classList.toggle('danger', gameSession.timeLeft <= 10);
        }
        if (gameSession.timeLeft <= 5 && gameSession.timeLeft > 0) {
          AUDIO.beep(880, 0.08);
        }
        if (gameSession.timeLeft <= 0) {
          gameSession.running = false;
          gameSession.endTime = null;
          gameSession.roundEnded = true;
          AUDIO.buzzer();
          openGame('taboo', false);
        }
      }, 200);
    }

    if (gameSession.running && !gameSession.roundEnded) {
      startTabooTicker();
    }

    if (gameSession.roundEnded) {
      document.querySelectorAll('[data-award-team]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const teamId = btn.getAttribute('data-award-team');
          const pts = gameSession.roundScore;
          if (pts > 0) {
            adjustTeamScore(teamId, pts);
            const team = state.teams.find((t) => t.id === teamId);
            showToast(`🏆 ¡+${pts} puntos sumados a ${team ? team.name : 'equipo'}!`);
          }
          advanceDeck('taboo');
          openGame('taboo', true);
        });
      });

      document.getElementById('btn-taboo-new-round').addEventListener('click', () => {
        AUDIO.click();
        advanceDeck('taboo');
        openGame('taboo', true);
      });
      return;
    }

    document.getElementById('btn-taboo-toggle').addEventListener('click', () => {
      gameSession.running = !gameSession.running;
      if (gameSession.running) {
        gameSession.endTime = performance.now() + gameSession.timeLeft * 1000;
      } else {
        gameSession.endTime = null;
      }
      AUDIO.beep(gameSession.running ? 620 : 420, 0.08);
      openGame('taboo', false);
    });

    document.getElementById('btn-taboo-hit').addEventListener('click', () => {
      gameSession.roundScore += 1;
      if (!gameSession.running && gameSession.timeLeft === 60) {
        gameSession.running = true;
        gameSession.endTime = performance.now() + 60000;
      }
      AUDIO.chime();
      advanceDeck('taboo');
      openGame('taboo', false);
    });

    document.getElementById('btn-taboo-pass').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('taboo');
      openGame('taboo', false);
    });

    document.getElementById('btn-taboo-foul').addEventListener('click', () => {
      AUDIO.buzzer();
      showToast('🚫 ¡Palabra prohibida! Toma 1 sorbo y sigue.');
      advanceDeck('taboo');
      openGame('taboo', false);
    });

    document.getElementById('btn-taboo-finish').addEventListener('click', () => {
      gameSession.running = false;
      gameSession.roundEnded = true;
      AUDIO.fanfare();
      openGame('taboo', false);
    });
  }

  /* ------------------------------------------------------------------------
     7. VERDADERO O FALSO EXPRESS (Todos de pie · 7 segundos)
     ------------------------------------------------------------------------ */
  function renderTrueFalse(meta) {
    const { item, position, total } = getCurrentCard('truefalse');
    const revealed = Boolean(gameSession.revealed);

    const innerHtml = `
      <div class="stage-card">
        <span class="card-kicker">⚡ Todos de Pie · 7 Segundos</span>
        <div class="timer-box">
          <div class="timer-top">
            <span>🙌 Arriba = Verdadero · 🙅 Cruzados = Falso</span>
            <span class="timer-digits" id="tf-timer-digits">7s</span>
          </div>
          <div class="timer-track"><div class="timer-fill" id="tf-timer-fill"></div></div>
        </div>
        <h3 class="big-prompt">${escapeHtml(item.statement)}</h3>
        ${
          revealed
            ? `<div class="reveal-box ${item.isTrue ? '' : 'is-false'}">
                <div class="reveal-number" style="font-size:clamp(2rem,5vw,3.6rem);color:${item.isTrue ? 'var(--safe)' : 'var(--spicy)'};">
                  ${item.isTrue ? '✅ ¡VERDADERO!' : '❌ ¡FALSO!'}
                </div>
                <p class="reveal-text">${escapeHtml(item.explanation)}</p>
              </div>`
            : ''
        }
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-turq" id="btn-tf-timer">⚡ Cuenta 7s</button>
        <button type="button" class="btn btn-gold btn-xl" id="btn-reveal" ${revealed ? 'disabled' : ''}>👀 Revelar (R)</button>
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">Siguiente tarjeta →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    let timeLeft = 7;
    let running = false;
    let timerId = null;

    const dEl = document.getElementById('tf-timer-digits');
    const fEl = document.getElementById('tf-timer-fill');
    const tBtn = document.getElementById('btn-tf-timer');

    tBtn.addEventListener('click', () => {
      if (running) return;
      timeLeft = 7;
      running = true;
      tBtn.textContent = '⏳ Corriendo...';
      dEl.textContent = '7s';
      fEl.style.width = '100%';
      dEl.classList.remove('danger');
      fEl.classList.remove('danger');
      AUDIO.beep(600, 0.08);

      timerId = registerInterval(() => {
        timeLeft -= 1;
        dEl.textContent = `${timeLeft}s`;
        fEl.style.width = `${(timeLeft / 7) * 100}%`;
        if (timeLeft <= 3 && timeLeft > 0) {
          dEl.classList.add('danger');
          fEl.classList.add('danger');
          AUDIO.beep(920, 0.09);
        }
        if (timeLeft <= 0) {
          clearInterval(timerId);
          running = false;
          tBtn.textContent = '🔄 Repetir 7s';
          AUDIO.countdownGo();
          showToast('🛑 ¡Manos quietas! Ahora revelen la respuesta.');
        }
      }, 1000);
    });

    document.getElementById('btn-reveal').addEventListener('click', () => {
      if (gameSession.revealed) return;
      gameSession.revealed = true;
      if (item.isTrue) AUDIO.chime();
      else AUDIO.buzzer();
      openGame('truefalse', false);
    });

    document.getElementById('btn-next-card').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('truefalse');
      openGame('truefalse', true);
    });
  }

  /* ------------------------------------------------------------------------
     8. CANTA O TOMA (Completa la letra + Reto de palabra 10s)
     ------------------------------------------------------------------------ */
  function renderSing(meta) {
    const { item, position, total } = getCurrentCard('sing');
    const revealed = Boolean(gameSession.revealed);

    let cardInner = '';
    let extraAction = '';

    if (item.mode === 'lyric') {
      cardInner = `
        <span class="card-kicker">🎵 Completa la Letra</span>
        <div style="font-size:clamp(1rem,1.8vw,1.35rem);font-weight:800;color:var(--turq);">${escapeHtml(item.artist)}</div>
        <h3 class="big-prompt">${escapeHtml(item.prompt)}</h3>
        ${
          revealed
            ? `<div class="reveal-box">
                <div style="font-weight:900;color:var(--gold);font-size:1.1rem;">🎤 Letra exacta:</div>
                <p class="reveal-text" style="font-size:clamp(1.2rem,2.4vw,1.8rem);">${escapeHtml(item.answer)}</p>
              </div>`
            : ''
        }
      `;
      extraAction = `<button type="button" class="btn btn-gold btn-xl" id="btn-reveal" ${revealed ? 'disabled' : ''}>🎤 Revelar letra (R)</button>`;
    } else {
      cardInner = `
        <span class="card-kicker">🎙️ Reto de Palabra · 10 Segundos</span>
        <div class="timer-box">
          <div class="timer-top">
            <span>⏱️ ¡Canta antes de 0!</span>
            <span class="timer-digits" id="sing-timer-digits">10s</span>
          </div>
          <div class="timer-track"><div class="timer-fill" id="sing-timer-fill"></div></div>
        </div>
        <h3 class="giant-word">${escapeHtml(item.keyword)}</h3>
        <p style="margin:0;color:var(--text-muted);font-size:clamp(1rem,1.8vw,1.3rem);font-weight:700;max-width:36ch;">
          ${escapeHtml(item.hint)}
        </p>
      `;
      extraAction = `<button type="button" class="btn btn-turq btn-xl" id="btn-sing-timer">⏱️ Iniciar 10s</button>`;
    }

    const innerHtml = `
      <div class="stage-card">${cardInner}</div>
      <div class="action-row">
        ${extraAction}
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">Siguiente reto →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    if (item.mode === 'lyric') {
      document.getElementById('btn-reveal').addEventListener('click', () => {
        if (gameSession.revealed) return;
        gameSession.revealed = true;
        AUDIO.chime();
        openGame('sing', false);
      });
    } else {
      let timeLeft = 10;
      let running = false;
      let timerId = null;
      const dEl = document.getElementById('sing-timer-digits');
      const fEl = document.getElementById('sing-timer-fill');
      const tBtn = document.getElementById('btn-sing-timer');

      tBtn.addEventListener('click', () => {
        if (running) {
          clearInterval(timerId);
          running = false;
          tBtn.textContent = '▶️ Reanudar';
          return;
        }
        if (timeLeft <= 0) timeLeft = 10;
        running = true;
        tBtn.textContent = '⏸️ Pausar';
        AUDIO.beep(640, 0.08);
        timerId = registerInterval(() => {
          timeLeft -= 1;
          dEl.textContent = `${timeLeft}s`;
          fEl.style.width = `${(timeLeft / 10) * 100}%`;
          dEl.classList.toggle('danger', timeLeft <= 3);
          fEl.classList.toggle('danger', timeLeft <= 3);
          if (timeLeft <= 3 && timeLeft > 0) AUDIO.beep(900, 0.09);
          if (timeLeft <= 0) {
            clearInterval(timerId);
            running = false;
            tBtn.textContent = '🔄 Repetir 10s';
            AUDIO.buzzer();
            showToast('⏰ ¡Tiempo! Si no cantó, toma 2 sorbos.');
          }
        }, 1000);
      });
    }

    document.getElementById('btn-next-card').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('sing');
      openGame('sing', true);
    });
  }

  /* ------------------------------------------------------------------------
     9. CAOS EXPRESS (Retos simultáneos para los 23 sin turnos)
     ------------------------------------------------------------------------ */
  function renderChaos(meta) {
    const { item, position, total } = getCurrentCard('chaos');

    const innerHtml = `
      <div class="stage-card">
        <span class="card-kicker ${item.spicy ? 'is-spicy' : ''}">
          ${item.spicy ? '🌶️ Caos Picante · Los 23 al tiempo' : '🌪️ Caos Simultáneo · Todos al tiempo'}
        </span>
        <div style="font-size:clamp(1.25rem,2.5vw,1.9rem);font-weight:900;color:var(--gold);">
          ${escapeHtml(item.title)}
        </div>
        <h3 class="big-prompt">${escapeHtml(item.text)}</h3>
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-primary btn-xl" id="btn-next-card">🌪️ Siguiente Caos →</button>
      </div>
    `;

    renderGameShell(meta, `Tarjeta ${position} / ${total}`, innerHtml);

    document.getElementById('btn-next-card').addEventListener('click', () => {
      AUDIO.click();
      advanceDeck('chaos');
      openGame('chaos', true);
    });
  }

  /* ------------------------------------------------------------------------
     RULETA DE CASTIGOS (CANVAS ANIMADO + WEB AUDIO)
     ------------------------------------------------------------------------ */
  let rouletteAngle = 0;
  let rouletteSpinning = false;

  function drawRoulette(angleRad) {
    const canvas = document.getElementById('roulette-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const slices = DATA.rouletteSlices;
    const count = slices.length;
    const arc = (Math.PI * 2) / count;
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = w / 2 - 10;

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < count; i++) {
      const start = angleRad + i * arc;
      const end = start + arc;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = slices[i].color;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#14111b';
      ctx.stroke();

      // Label
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + arc / 2);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#0b0a0e';
      ctx.font = '900 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      // Dark outline for contrast on all slice colors
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 3;
      ctx.strokeText(slices[i].short, r - 18, 0);
      ctx.fillText(slices[i].short, r - 18, 0);
      ctx.restore();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#14111b';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();

    ctx.fillStyle = '#faf6f0';
    ctx.font = '900 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🔥', cx, cy + 1);
  }

  function spinRoulette() {
    if (rouletteSpinning) return;
    rouletteSpinning = true;

    const btn = document.getElementById('btn-spin-roulette');
    const resultBox = document.getElementById('roulette-result');
    btn.disabled = true;
    btn.textContent = '🎡 Girando...';
    resultBox.classList.add('hidden');

    const slices = DATA.rouletteSlices;
    const count = slices.length;
    const arc = (Math.PI * 2) / count;

    const startAngle = rouletteAngle;
    const extraSpins = (5 + Math.random() * 3) * Math.PI * 2;
    const randomOffset = Math.random() * Math.PI * 2;
    const totalDelta = extraSpins + randomOffset;
    const duration = 4200;
    const startTime = performance.now();

    let lastSliceTick = -1;

    function animate(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3.3);
      rouletteAngle = startAngle + totalDelta * eased;
      drawRoulette(rouletteAngle);

      // Compute which slice is at top pointer (-PI/2)
      const normalized = (((-Math.PI / 2 - rouletteAngle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const sliceIdx = Math.floor(normalized / arc) % count;

      if (sliceIdx !== lastSliceTick) {
        lastSliceTick = sliceIdx;
        AUDIO.rouletteTick();
      }

      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        rouletteSpinning = false;
        btn.disabled = false;
        btn.textContent = '🔥 ¡GIRAR OTRA VEZ!';
        const winner = slices[sliceIdx];
        document.getElementById('roulette-result-title').textContent = `🎯 ${winner.label}`;
        document.getElementById('roulette-result-detail').textContent = winner.detail;
        resultBox.classList.remove('hidden');
        AUDIO.fanfare();
      }
    }

    requestAnimationFrame(animate);
  }

  /* ------------------------------------------------------------------------
     EDITOR DE EQUIPOS (2 A 6 EQUIPOS)
     ------------------------------------------------------------------------ */
  function renderTeamsEditor() {
    const list = document.getElementById('teams-editor-list');
    const addBtn = document.getElementById('btn-add-team');
    addBtn.disabled = state.teams.length >= 6;
    addBtn.style.opacity = state.teams.length >= 6 ? '0.45' : '1';

    list.innerHTML = state.teams
      .map(
        (team, idx) => `
        <div class="team-edit-row" data-edit-idx="${idx}">
          <button type="button" class="emoji-cycle-btn" data-cycle-emoji="${idx}" title="Cambiar emoji">${escapeHtml(team.emoji)}</button>
          <input type="text" class="team-name-input" data-edit-name="${idx}" value="${escapeHtml(team.name)}" maxlength="22" aria-label="Nombre del equipo ${idx + 1}">
          <button type="button" class="color-cycle-btn" data-cycle-color="${idx}" style="background:${escapeHtml(team.color)}" title="Cambiar color" aria-label="Cambiar color"></button>
          <button type="button" class="remove-team-btn" data-remove-team="${idx}" ${state.teams.length <= 2 ? 'disabled style="opacity:0.35"' : ''} title="Eliminar equipo" aria-label="Eliminar equipo">✕</button>
        </div>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     MODALES Y EVENTOS GLOBALES
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    if (id === 'modal-roulette') {
      drawRoulette(rouletteAngle);
    } else if (id === 'modal-teams') {
      renderTeamsEditor();
    }
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('hidden');
  }

  function closeAllModals() {
    ['modal-roulette', 'modal-teams', 'modal-reset'].forEach(closeModal);
  }

  function isAnyOverlayOpen() {
    return ['modal-roulette', 'modal-teams', 'modal-reset', 'explosion-overlay', 'countdown-overlay'].some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });
  }

  function bindGlobalEvents() {
    // Volver al menú desde logo
    document.getElementById('home-brand-btn').addEventListener('click', () => {
      AUDIO.click();
      renderMenu();
    });

    // Switch de intensidad Tranqui / Picante
    document.getElementById('btn-mode-tranqui').addEventListener('click', () => {
      if (state.mode === 'tranqui') return;
      state.mode = 'tranqui';
      saveState();
      AUDIO.click();
      renderTopBar();
      showToast('🟢 Modo Familiar / Tranqui activado');
      if (currentGame) openGame(currentGame, true);
      else renderMenu();
    });

    document.getElementById('btn-mode-spicy').addEventListener('click', () => {
      if (state.mode === 'spicy') return;
      state.mode = 'spicy';
      saveState();
      AUDIO.fanfare();
      renderTopBar();
      showToast('🌶️ ¡Modo Picante / Solo Adultos activado!');
      if (currentGame) openGame(currentGame, true);
      else renderMenu();
    });

    // Mute global
    document.getElementById('btn-mute').addEventListener('click', () => {
      state.muted = !state.muted;
      AUDIO.setMuted(state.muted);
      saveState();
      renderTopBar();
      if (!state.muted) AUDIO.click();
      showToast(state.muted ? '🔇 Sonido silenciado' : '🔊 Sonido activado');
    });

    // Botón reiniciar
    document.getElementById('btn-reset-game').addEventListener('click', () => {
      AUDIO.click();
      openModal('modal-reset');
    });

    document.getElementById('btn-reset-scores-only').addEventListener('click', () => {
      state.teams.forEach((t) => { t.score = 0; });
      saveState();
      renderTopBar();
      closeModal('modal-reset');
      AUDIO.click();
      showToast('📊 Puntajes reiniciados a 0');
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      state.teams.forEach((t) => { t.score = 0; });
      state.decks = {};
      saveState();
      renderTopBar();
      closeModal('modal-reset');
      AUDIO.fanfare();
      showToast('🔥 Partida reiniciada: puntajes en 0 y todos los mazos barajados');
      if (currentGame) openGame(currentGame, true);
      else renderMenu();
    });

    // Delegación en Marcador (+1 / -1)
    document.getElementById('scoreboard-strip').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-score-delta]');
      if (!btn) return;
      const teamId = btn.getAttribute('data-team-id');
      const delta = Number(btn.getAttribute('data-score-delta'));
      adjustTeamScore(teamId, delta);
    });

    // Delegación en Menú Principal (abrir juego)
    document.getElementById('main-stage').addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-game]');
      if (!card) return;
      AUDIO.click();
      openGame(card.getAttribute('data-open-game'), true);
    });

    // Configurar equipos
    document.getElementById('btn-edit-teams').addEventListener('click', () => {
      AUDIO.click();
      openModal('modal-teams');
    });

    document.getElementById('btn-add-team').addEventListener('click', () => {
      if (state.teams.length >= 6) return;
      const n = state.teams.length + 1;
      state.teams.push({
        id: 't' + Date.now(),
        name: `Equipo ${n}`,
        emoji: DATA.teamEmojis[(n - 1) % DATA.teamEmojis.length],
        color: DATA.teamColors[(n - 1) % DATA.teamColors.length],
        score: 0
      });
      saveState();
      renderTopBar();
      renderTeamsEditor();
      AUDIO.click();
    });

    const teamsEditorList = document.getElementById('teams-editor-list');
    teamsEditorList.addEventListener('click', (e) => {
      const emojiBtn = e.target.closest('[data-cycle-emoji]');
      if (emojiBtn) {
        const idx = Number(emojiBtn.getAttribute('data-cycle-emoji'));
        const cur = DATA.teamEmojis.indexOf(state.teams[idx].emoji);
        state.teams[idx].emoji = DATA.teamEmojis[(cur + 1) % DATA.teamEmojis.length];
        saveState();
        renderTopBar();
        renderTeamsEditor();
        AUDIO.click();
        return;
      }

      const colorBtn = e.target.closest('[data-cycle-color]');
      if (colorBtn) {
        const idx = Number(colorBtn.getAttribute('data-cycle-color'));
        const cur = DATA.teamColors.indexOf(state.teams[idx].color);
        state.teams[idx].color = DATA.teamColors[(cur + 1) % DATA.teamColors.length];
        saveState();
        renderTopBar();
        renderTeamsEditor();
        AUDIO.click();
        return;
      }

      const removeBtn = e.target.closest('[data-remove-team]');
      if (removeBtn && state.teams.length > 2) {
        const idx = Number(removeBtn.getAttribute('data-remove-team'));
        state.teams.splice(idx, 1);
        saveState();
        renderTopBar();
        renderTeamsEditor();
        AUDIO.click();
      }
    });

    teamsEditorList.addEventListener('input', (e) => {
      const input = e.target.closest('[data-edit-name]');
      if (!input) return;
      const idx = Number(input.getAttribute('data-edit-name'));
      state.teams[idx].name = input.value.trim() || `Equipo ${idx + 1}`;
      saveState();
      renderTopBar();
    });

    // Ruleta flotante
    document.getElementById('btn-open-roulette').addEventListener('click', () => {
      AUDIO.click();
      openModal('modal-roulette');
    });

    document.getElementById('btn-spin-roulette').addEventListener('click', spinRoulette);

    // Cerrar modales
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.click();
        closeModal(btn.getAttribute('data-close-modal'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    // Cerrar explosión bomba -> siguiente categoría
    document.getElementById('btn-dismiss-explosion').addEventListener('click', () => {
      document.getElementById('explosion-overlay').classList.add('hidden');
      AUDIO.click();
      if (currentGame === 'bomb') {
        advanceDeck('bomb');
        openGame('bomb', true);
      }
    });

    // Atajos de teclado del anfitrión: Espacio = siguiente, R = revelar, M = mute, Esc = cerrar
    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        closeAllModals();
        document.getElementById('explosion-overlay').classList.add('hidden');
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        document.getElementById('btn-mute').click();
        return;
      }

      if (isAnyOverlayOpen() || !currentGame) return;

      if (e.code === 'Space') {
        e.preventDefault();
        const nextBtn = document.getElementById('btn-next-card') || document.getElementById('btn-taboo-pass');
        if (nextBtn) nextBtn.click();
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        const revealBtn = document.getElementById('btn-reveal');
        if (revealBtn && !revealBtn.disabled) {
          e.preventDefault();
          revealBtn.click();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     REGISTRO PWA SERVICE WORKER (Solo HTTP/HTTPS, cero errores en file://)
     ------------------------------------------------------------------------ */
  function registerServiceWorker() {
    const isSecureOrigin =
      window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if ('serviceWorker' in navigator && isSecureOrigin) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  /* ------------------------------------------------------------------------
     ARRANQUE
     ------------------------------------------------------------------------ */
  renderTopBar();
  renderMenu();
  bindGlobalEvents();
  registerServiceWorker();
})();
