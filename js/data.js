/* ==========================================================================
   ASADO PARTY — Edición Colombia | Banco Completo de Contenido (100% Local)
   Sabor colombiano auténtico + guiños al gremio salud/médicos + chismes
   anónimos de oficina/clínica estrictamente filtrados (tranqui / picante).
   ========================================================================== */

window.ASADO_DATA = {
  /* ------------------------------------------------------------------------
     EQUIPOS POR DEFECTO Y OPCIONES DE PERSONALIZACIÓN
     ------------------------------------------------------------------------ */
  defaultTeams: [
    { id: 't1', name: 'Los Braseros', emoji: '🔥', color: '#ff5a1f', score: 0 },
    { id: 't2', name: 'Los de Turno', emoji: '🩺', color: '#2dd4bf', score: 0 },
    { id: 't3', name: 'Los Picantes', emoji: '🌶️', color: '#f43f5e', score: 0 },
    { id: 't4', name: 'Los Poleros', emoji: '🍺', color: '#fbbf24', score: 0 }
  ],

  teamEmojis: ['🔥', '🩺', '🌶️', '🍺', '🥩', '🇨🇴', '⚡', '💊', '🥃', '💣', '👑', '🚑'],
  teamColors: ['#ff5a1f', '#2dd4bf', '#f43f5e', '#fbbf24', '#a855f7', '#38bdf8', '#22c55e', '#fb7185'],

  /* ------------------------------------------------------------------------
     RULETA DE CASTIGOS (10 gajos balanceados y divertidos)
     ------------------------------------------------------------------------ */
  rouletteSlices: [
    { label: 'Toma 2 sorbos', short: '2 Sorbos', detail: '¡Formulado por el parche! Tómate 2 buenos sorbos cada 10 segundos.', color: '#ff5a1f' },
    { label: 'Elige quién toma', short: 'Tú Eliges', detail: 'Señala a 2 personas del asado para que tomen un sorbo de inmediato.', color: '#2dd4bf' },
    { label: '¡Brindis todos!', short: 'Brindis', detail: '¡Arriba los vasos! Todos los 23 brindan y toman un sorbo al tiempo.', color: '#fbbf24' },
    { label: 'Fondo o secreto', short: 'Secreto', detail: 'Toma 3 sorbos grandes O confiesa un secreto real del grupo (cero nombres).', color: '#e11d48' },
    { label: '¡Te salvaste!', short: 'Repartes 3', detail: 'Alta médica inmediata: te salvas y repartes 3 sorbos como quieras.', color: '#10b981' },
    { label: 'Toma el líder', short: 'Al Líder', detail: 'Por ir ganando, todo el equipo con más puntos toma 1 sorbo.', color: '#8b5cf6' },
    { label: 'Chisme anónimo', short: 'Chisme', detail: 'Cuenta una anécdota loca de la oficina o un turno (sin nombres) o toma 2 sorbos.', color: '#f97316' },
    { label: 'El de tu derecha', short: 'Derecha', detail: 'La persona que está a tu derecha toma 2 sorbos por ti.', color: '#06b6d4' },
    { label: 'Imita a alguien', short: 'Imitación', detail: 'Imita un gesto o frase típica de alguien del grupo (10s) o toma 2 sorbos.', color: '#ec4899' },
    { label: '¡Doble o nada!', short: 'Doble Giro', detail: 'Toma 1 sorbo ya y gira otra vez para cumplir el siguiente castigo.', color: '#eab308' }
  ],

  /* ------------------------------------------------------------------------
     METADATOS DE LOS 9 MODOS DE JUEGO
     ------------------------------------------------------------------------ */
  games: [
    {
      id: 'trivia',
      icon: '🇨🇴',
      title: 'Trivia Criolla',
      subtitle: 'Por equipos · 20s',
      badge: '40 preguntas',
      accent: '#fbbf24',
      rule: 'Un equipo responde antes de que acaben los 20 segundos. ¡Si acierta, súmale +1 punto!',
      drinkRule: '🍺 Si el equipo falla o se acaba el tiempo, todo el equipo toma un sorbo.'
    },
    {
      id: 'closer',
      icon: '🎯',
      title: '¿Más Cerca o Más Lejos?',
      subtitle: 'Estimación exacta',
      badge: '28 retos',
      accent: '#2dd4bf',
      rule: 'Todos los equipos dicen su número en voz alta antes de revelar. El más cercano gana +1 punto.',
      drinkRule: '🍺 El equipo que quede más lejos del número real toma un sorbo.'
    },
    {
      id: 'bomb',
      icon: '💣',
      title: 'La Bomba de Tiempo',
      subtitle: '15 a 45s ocultos',
      badge: '36 categorías',
      accent: '#ff5a1f',
      rule: 'Enciende la bomba y pasen el turno rápido diciendo algo válido de la categoría sin repetir.',
      drinkRule: '💥 Quien tenga el turno cuando explote la bomba toma 2 sorbos.'
    },
    {
      id: 'likely',
      icon: '👉',
      title: '¿Quién es más probable...?',
      subtitle: 'Votación a la de 3',
      badge: '40 tarjetas',
      accent: '#f43f5e',
      rule: 'Lean la frase, presionen "3... 2... 1... ¡SEÑALEN!" y apunten todos al tiempo sin pena.',
      drinkRule: '🍺 La persona más señalada (o empatados) toma un sorbo por la fama ganada.'
    },
    {
      id: 'never',
      icon: '🍻',
      title: 'Yo Nunca Nunca',
      subtitle: 'Confesiones del parche',
      badge: '44 tarjetas',
      accent: '#a855f7',
      rule: 'Sin mentir ni esconderse: lean la frase en voz alta y miren quiénes bajan la mirada.',
      drinkRule: '🍺 Quien SÍ lo haya hecho toma un sorbo. (Si solo 1 persona lo hizo, cuenta la historia o toma doble).'
    },
    {
      id: 'taboo',
      icon: '🗣️',
      title: 'Dilo Sin Decirlo',
      subtitle: 'Tabú · 60 segundos',
      badge: '36 tarjetas',
      accent: '#38bdf8',
      rule: 'Haz que tu equipo adivine la palabra grande en 60s SIN decir las 4 prohibidas ni derivados.',
      drinkRule: '🍺 Si dices una palabra prohibida, tomas un sorbo y pasas de tarjeta.'
    },
    {
      id: 'truefalse',
      icon: '⚡',
      title: 'Verdadero o Falso Express',
      subtitle: 'Todos de pie · 7s',
      badge: '30 datos',
      accent: '#22c55e',
      rule: 'Todos de pie: manos arriba = VERDADERO, brazos cruzados = FALSO. ¡Decidan en 7 segundos!',
      drinkRule: '🍺 Todos los que se equivoquen toman un sorbo al revelar la verdad.'
    },
    {
      id: 'sing',
      icon: '🎤',
      title: 'Canta o Toma',
      subtitle: 'Letra o palabra · 10s',
      badge: '30 retos',
      accent: '#fb7185',
      rule: 'Completa la letra exacta del clásico o canta en menos de 10s cualquier canción con la palabra clave.',
      drinkRule: '🍺 Si te bloqueas, no te sabes la letra o se acaba el tiempo: tomas 2 sorbos.'
    },
    {
      id: 'chaos',
      icon: '🌪️',
      title: 'Caos Express',
      subtitle: 'Retos para los 23',
      badge: '30 caos',
      accent: '#f97316',
      rule: 'Sin turnos: todos los 23 participan al mismo tiempo apenas el anfitrión lea la tarjeta.',
      drinkRule: '🍺 El perdedor o los aludidos en la tarjeta toman un sorbo de inmediato.'
    }
  ],

  /* ------------------------------------------------------------------------
     1. TRIVIA CRIOLLA (40 preguntas verificadas)
     Categorías: Cultura Colombiana, Música, TV/Novelas, Deportes, Cultura General
     ------------------------------------------------------------------------ */
  trivia: [
    // Cultura Colombiana (9)
    {
      category: 'Cultura Colombiana',
      question: '¿Cuál es el plato típico de Boyacá y Cundinamarca que lleva papa sabanera, pastusa, criolla, pollo y guascas?',
      options: ['Sancocho trifásico', 'Ajiaco santafereño', 'Mondongo paisa', 'Mute santandereano'],
      answer: 1,
      fact: 'Las guascas son la hierba aromática que le da el sabor inconfundible al ajiaco bogotano.'
    },
    {
      category: 'Cultura Colombiana',
      question: 'En Colombia, si alguien te dice que "dio papaya", ¿qué significa exactamente?',
      options: ['Invitó el almuerzo', 'Se regaló o dejó la oportunidad servida', 'Llegó demasiado temprano', 'Se enamoró a primera vista'],
      answer: 1,
      fact: 'El dicho popular completo es: "No dé papaya, porque papaya puesta, papaya partida".'
    },
    {
      category: 'Cultura Colombiana',
      question: '¿En qué departamento de Colombia está ubicado el famoso río de los cinco colores, Caño Cristales?',
      options: ['Amazonas', 'Meta', 'Caquetá', 'Guaviare'],
      answer: 1,
      fact: 'Está en la Sierra de la Macarena (Meta) y sus colores provienen de la planta acuática Macarenia clavigera.'
    },
    {
      category: 'Cultura Colombiana',
      question: '¿Cuál es el árbol nacional de Colombia, famoso por crecer altísimo en el Valle de Cocora?',
      options: ['Ceiba barrigona', 'Palma de cera del Quindío', 'Guayacán amarillo', 'Roble andino'],
      answer: 1,
      fact: 'La palma de cera (Ceroxylon quindiuense) puede superar los 60 metros de altura.'
    },
    {
      category: 'Cultura Colombiana',
      question: '¿Qué ciudad colombiana es conocida oficialmente como "La Sucursal del Cielo"?',
      options: ['Medellín', 'Cartagena', 'Cali', 'Bucaramanga'],
      answer: 2,
      fact: 'Cali es además reconocida mundialmente como la capital mundial de la salsa.'
    },
    {
      category: 'Cultura Colombiana',
      question: '¿Qué billete colombiano tiene actualmente la imagen de Gabriel García Márquez y mariposas amarillas?',
      options: ['$20.000', '$50.000', '$100.000', '$10.000'],
      answer: 1,
      fact: 'El billete de $50.000 homenajea a Gabo en el anverso y a Ciudad Perdida en el reverso.'
    },
    {
      category: 'Cultura Colombiana',
      question: '¿En qué fecha se conmemora la Batalla de Boyacá, festivo nacional en Colombia?',
      options: ['20 de julio', '7 de agosto', '11 de noviembre', '12 de octubre'],
      answer: 1,
      fact: 'La Batalla de Boyacá ocurrió el 7 de agosto de 1819 y selló la independencia definitiva.'
    },
    {
      category: 'Cultura Colombiana',
      question: '¿De qué región colombiana son originarias las hormigas culonas como manjar tradicional?',
      options: ['Santander', 'Nariño', 'Huila', 'Tolima'],
      answer: 0,
      fact: 'En Santander se recolectan las reinas en época de lluvias entre marzo y junio y se tuestan con sal.'
    },
    {
      category: 'Cultura Colombiana',
      question: 'Si un paisa te dice que algo está "muy charro", ¿qué quiere decir?',
      options: ['Que es de México', 'Que es muy gracioso o chistoso', 'Que está aburrido', 'Que salió muy caro'],
      answer: 1,
      fact: 'En Antioquia "charro" significa gracioso, mientras en otras zonas del país se usa para decir "aburrido".'
    },

    // Música (9)
    {
      category: 'Música',
      question: '¿Qué famoso cantante vallenato es conocido como "El Cacique de La Junta"?',
      options: ['Rafael Orozco', 'Diomedes Díaz', 'Jorge Oñate', 'Silvestre Dangond'],
      answer: 1,
      fact: 'Diomedes nació en La Junta, La Guajira, y es uno de los mayores vendedores de discos de la historia colombiana.'
    },
    {
      category: 'Música',
      question: '¿Qué salsero colombiano inmortalizó "En Barranquilla me quedo" y "La Rebelión"?',
      options: ['Fruko', 'Joe Arroyo', 'Willy García', 'Piper Pimienta'],
      answer: 1,
      fact: 'Álvaro José Arroyo nació en Cartagena, pero adoptó a Barranquilla como su casa y ganó múltiples Congos de Oro.'
    },
    {
      category: 'Música',
      question: '¿Qué banda bogotana lanzó en 1995 el álbum icónico "El Dorado" con el tema "Bolero Falaz"?',
      options: ['Aterciopelados', 'Bomba Estéreo', 'Morat', 'Doctor Krápula'],
      answer: 0,
      fact: 'Andrea Echeverri y Héctor Buitrago pusieron el rock colombiano en el mapa de toda Latinoamérica.'
    },
    {
      category: 'Música',
      question: '¿Cuál de estas canciones NO es del Binomio de Oro de América?',
      options: ['Olvídala', 'Osito Dormilón', 'Sin Medir Distancias', 'Niña Bonita'],
      answer: 2,
      fact: '"Sin Medir Distancias" es un himno eterno de Diomedes Díaz con el acordeón de El Cocha Molina.'
    },
    {
      category: 'Música',
      question: '¿En qué año lanzó Shakira el álbum "Pies Descalzos", que la catapultó a la fama internacional?',
      options: ['1991', '1995', '1999', '2001'],
      answer: 1,
      fact: '"Estoy Aquí", "¿Dónde Estás Corazón?" y "Antología" salieron de ese disco de 1995.'
    },
    {
      category: 'Música',
      question: '¿Qué canción clásica de Grupo Niche dice "Si por la quinta vas pasando, es mi Cali bella que vas mirando"?',
      options: ['Cali Ají', 'Cali Pachanguero', 'Gotas de Lluvia', 'Una Aventura'],
      answer: 1,
      fact: 'Compuesta por Jairo Varela en 1984, es prácticamente el segundo himno de Cali.'
    },
    {
      category: 'Música',
      question: '¿Cuál es el verdadero nombre de pila del reggaetonero paisa Feid (Ferxxo)?',
      options: ['Salomón Villada Hoyos', 'José Álvaro Osorio', 'Juan Luis Londoño', 'Camilo Echeverry'],
      answer: 0,
      fact: 'Antes de triunfar como solista, Feid compuso éxitos mundiales como "Ginza" de J Balvin.'
    },
    {
      category: 'Música',
      question: '¿Qué vallenato tiene el coro "Si tu amor no vuelve, me quedaré esperando"?',
      options: ['Tarde lo Conocí', 'Los Caminos de la Vida', 'Si Tu Amor No Vuelve (Binomio de Oro)', 'Hoja en Blanco'],
      answer: 2,
      fact: 'Fue interpretada por Jean Carlos Centeno con el Binomio de Oro de América en 1998.'
    },
    {
      category: 'Música',
      question: '¿De qué ciudad colombiana es oriunda Karol G ("La Bichota")?',
      options: ['Cali', 'Barranquilla', 'Medellín', 'Pereira'],
      answer: 2,
      fact: 'Carolina Giraldo Navarro nació en Medellín y llenó el Atanasio Girardot con su "Mañana Será Bonito Fest".'
    },

    // TV/Novelas (7)
    {
      category: 'TV/Novelas',
      question: 'En "Yo soy Betty, la fea", ¿cómo se llamaba la empresa de moda donde trabajaba Beatriz Pinzón?',
      options: ['Moda Latina', 'Ecomoda', 'Hugo Lombardi S.A.', 'Terramoda'],
      answer: 1,
      fact: 'El famoso "Cuartel de las Feas" se reunía en el baño y en el restaurante El Corrientazo.'
    },
    {
      category: 'TV/Novelas',
      question: '¿Cuál era el icónico paso de baile que hizo famoso Miguel Varoni en "Pedro el Escamoso"?',
      options: ['El Serrucho', 'El Pirulino', 'El Meneo', 'El Pasito Tun Tun'],
      answer: 1,
      fact: 'La canción "El Pirulino" es original de Los Golden Boys y revivió en todo el continente gracias a la novela.'
    },
    {
      category: 'TV/Novelas',
      question: 'En "Pasión de Gavilanes", ¿cuál era el apellido de los tres hermanos protagonistas?',
      options: ['Elizondo', 'Reyes', 'Escandón', 'Salazar'],
      answer: 1,
      fact: 'Juan, Óscar y Franco Reyes buscaban vengar la muerte de su hermana Libia frente a las hermanas Elizondo.'
    },
    {
      category: 'TV/Novelas',
      question: '¿Cómo se llama el icónico programa de humor colombiano con más de 50 años al aire en Caracol?',
      options: ['Dejémonos de Vainas', 'Sábados Felices', 'Tentaciones', 'El Siguiente Programa'],
      answer: 1,
      fact: 'Sábados Felices nació en 1972 y ostenta el Récord Guinness como el programa de humor más antiguo de la TV mundial.'
    },
    {
      category: 'TV/Novelas',
      question: 'En "Yo soy Betty, la fea", ¿cuántos semestres de finanzas estudió "La Peliteñida" en la San Marino?',
      options: ['Cuatro semestres', 'Cinco semestres', 'Seis semestres', 'Ocho semestres'],
      answer: 2,
      fact: '"¡Yo hice seis semestres de finanzas en la San Marino!" es una de las frases más repetidas de la TV colombiana.'
    },
    {
      category: 'TV/Novelas',
      question: '¿En qué hospital ficticio transcurre la famosa serie médica "Grey\'s Anatomy" (actualmente Grey Sloan)?',
      options: ['Princeton-Plainsboro', 'Seattle Grace', 'San Buenaventura', 'County General'],
      answer: 1,
      fact: 'Arrancó como Seattle Grace Hospital y después se rebautizó Grey Sloan Memorial Hospital.'
    },
    {
      category: 'TV/Novelas',
      question: '¿Cómo se llamaba el lobo rojo de peluche más famoso de las mañanas infantiles en Caracol ("Club 10")?',
      options: ['Dinodoro', 'Aurelio Cheveroni', 'Mery Moon', 'Camilo'],
      answer: 1,
      fact: 'Aurelio Cheveroni todavía es tendencia en redes sociales y memes en toda Colombia.'
    },

    // Deportes (8)
    {
      category: 'Deportes',
      question: '¿Quién anotó el famoso gol de media volea contra Uruguay en el Mundial 2014 que ganó el Premio Puskás?',
      options: ['Radamel Falcao', 'James Rodríguez', 'Juan Guillermo Cuadrado', 'Teófilo Gutiérrez'],
      answer: 1,
      fact: 'James controló de pecho y remató de zurda desde fuera del área en el Estadio Maracaná.'
    },
    {
      category: 'Deportes',
      question: '¿Qué ciclista colombiano hizo historia en 2019 al ser el primer latinoamericano en ganar el Tour de Francia?',
      options: ['Nairo Quintana', 'Rigoberto Urán', 'Egan Bernal', 'Lucho Herrera'],
      answer: 2,
      fact: 'Egan Bernal ganó el Tour de Francia con solo 22 años, uno de los campeones más jóvenes de la historia.'
    },
    {
      category: 'Deportes',
      question: '¿Quién hizo la legendaria jugada del "Escorpión" en el estadio de Wembley en 1995?',
      options: ['Óscar Córdoba', 'Faryd Mondragón', 'René Higuita', 'Miguel Calero'],
      answer: 2,
      fact: 'Aunque la jugada había sido anulada por fuera de lugar, el Escorpión de Higuita dio la vuelta al mundo.'
    },
    {
      category: 'Deportes',
      question: '¿Qué deportista colombiana es doble campeona olímpica de BMX (Londres 2012 y Río 2016)?',
      options: ['Caterine Ibargüen', 'Mariana Pajón', 'María Isabel Urrutia', 'Yuri Alvear'],
      answer: 1,
      fact: 'Mariana Pajón sumó además medalla de plata en Tokio 2020, convirtiéndose en la reina histórica del BMX.'
    },
    {
      category: 'Deportes',
      question: '¿Cuántos goles anotó Faustino "El Tino" Asprilla en el histórico 5-0 contra Argentina en 1993?',
      options: ['1 gol', '2 goles', '3 goles', 'Ninguno'],
      answer: 1,
      fact: 'Freddy Rincón hizo 2, El Tino Asprilla hizo 2 y Adolfo "El Tren" Valencia marcó el quinto.'
    },
    {
      category: 'Deportes',
      question: '¿Quién fue la primera deportista colombiana en ganar una medalla de ORO olímpica (Sídney 2000)?',
      options: ['Mariana Pajón', 'María Isabel Urrutia', 'Ximena Restrepo', 'Caterine Ibargüen'],
      answer: 1,
      fact: 'María Isabel Urrutia ganó el oro en levantamiento de pesas categoría 75 kg en el año 2000.'
    },
    {
      category: 'Deportes',
      question: '¿Qué club colombiano ganó la Copa Libertadores en 2004 derrotando a Boca Juniors en penales?',
      options: ['América de Cali', 'Once Caldas', 'Millonarios', 'Santa Fe'],
      answer: 1,
      fact: 'Once Caldas de Manizales, dirigido por Luis Fernando Montoya, dio una de las mayores sorpresas del fútbol mundial.'
    },
    {
      category: 'Deportes',
      question: '¿Qué piloto bogotano ganó las 500 Millas de Indianápolis dos veces (2000 y 2015) y el GP de Mónaco de F1?',
      options: ['Roberto Guerrero', 'Juan Pablo Montoya', 'Gabby Chaves', 'Tatiana Calderón'],
      answer: 1,
      fact: 'Montoya está a solo las 24 Horas de Le Mans de completar la Triple Corona del automovilismo.'
    },

    // Cultura General (7 — con guiños entretenidos de salud y ciencia)
    {
      category: 'Cultura General',
      question: '¿Cuál es el único planeta del sistema solar que gira en sentido horario (al revés que casi todos)?',
      options: ['Marte', 'Venus', 'Júpiter', 'Mercurio'],
      answer: 1,
      fact: 'En Venus el Sol sale por el oeste y se pone por el este, y un día dura más que su propio año.'
    },
    {
      category: 'Cultura General',
      question: '¿Qué ingeniero electrónico colombiano inventó en 1958 el primer marcapasos artificial externo con electrodos internos?',
      options: ['Rodolfo Llinás', 'Jorge Reynolds Pombo', 'Salomón Hakim', 'Manuel Elkin Patarroyo'],
      answer: 1,
      fact: 'Jorge Reynolds construyó el primer marcapasos usando una batería de carro, salvando millones de vidas después.'
    },
    {
      category: 'Cultura General',
      question: '¿Cuál es el órgano más grande del cuerpo humano por superficie y peso?',
      options: ['El hígado', 'La piel', 'El intestino delgado', 'Los pulmones'],
      answer: 1,
      fact: 'La piel representa cerca del 15% del peso corporal total y mide casi 2 metros cuadrados en un adulto.'
    },
    {
      category: 'Cultura General',
      question: '¿Qué neurocirujano colombiano describió la hidrocefalia de presión normal (y creó la famosa válvula que lleva su apellido)?',
      options: ['Salomón Hakim', 'José Ignacio Barraquer', 'Rodolfo Llinás', 'Emilio Yunis'],
      answer: 0,
      fact: 'El Dr. Salomón Hakim revolucionó la neurocirugía mundial desde Bogotá en los años 60.'
    },
    {
      category: 'Cultura General',
      question: '¿Qué país tiene la mayor cantidad de husos horarios en el mundo contando sus territorios de ultramar?',
      options: ['Rusia', 'Estados Unidos', 'Francia', 'China'],
      answer: 2,
      fact: 'Francia abarca 12 husos horarios debido a sus departamentos y territorios repartidos por varios océanos.'
    },
    {
      category: 'Cultura General',
      question: '¿Qué parte del cuerpo humano NO tiene vasos sanguíneos propios y obtiene el oxígeno directo del aire?',
      options: ['El lóbulo de la oreja', 'La córnea del ojo', 'La punta de la nariz', 'El esmalte de las uñas'],
      answer: 1,
      fact: 'La córnea debe ser 100% transparente para dejar pasar la luz, por eso carece de vasos sanguíneos.'
    },
    {
      category: 'Cultura General',
      question: '¿Cuál es el país más pequeño del mundo en superficie?',
      options: ['Mónaco', 'San Marino', 'Ciudad del Vaticano', 'Liechtenstein'],
      answer: 2,
      fact: 'La Ciudad del Vaticano mide apenas 0,44 km² (menos que un parque grande de ciudad).'
    }
  ],

  /* ------------------------------------------------------------------------
     2. ¿MÁS CERCA O MÁS LEJOS? (28 preguntas con cifras reales verificadas)
     ------------------------------------------------------------------------ */
  closer: [
    { question: '¿A cuántos metros sobre el nivel del mar está Bogotá?', answer: 2640, unit: 'metros', note: 'Por eso en Bogotá el agua hierve más rápido y las visitas se ahogan subiendo escaleras.' },
    { question: '¿En qué año le ganó Colombia 5-0 a Argentina en el Estadio Monumental?', answer: 1993, unit: '', note: 'Fue el inolvidable 5 de septiembre de 1993 en las eliminatorias a USA 94.' },
    { question: '¿En qué año ganó Gabriel García Márquez el Premio Nobel de Literatura?', answer: 1982, unit: '', note: 'Fue a recibirlo en Estocolmo vestido con liquiliqui blanco caribeño.' },
    { question: '¿Cuántos departamentos tiene Colombia (sin contar el Distrito Capital)?', answer: 32, unit: 'departamentos', note: '32 departamentos más Bogotá como Distrito Capital.' },
    { question: '¿En qué año se estrenó originalmente "Yo soy Betty, la fea" en Colombia?', answer: 1999, unit: '', note: 'Salió al aire el 25 de octubre de 1999 y luego fue adaptada en más de 25 países.' },
    { question: '¿Cuántos metros de altura tiene el Pico Cristóbal Colón, el punto más alto de Colombia?', answer: 5775, unit: 'metros', note: 'Ubicado en la Sierra Nevada de Santa Marta, la montaña costera más alta del mundo.' },
    { question: '¿En qué año se fundó Cervecería Bavaria en Colombia?', answer: 1889, unit: '', note: 'Fundada por Leo Siegfried Kopp en Bogotá el 4 de abril de 1889.' },
    { question: '¿Cuántos kilómetros de longitud tiene el Río Magdalena?', answer: 1540, unit: 'km', note: 'Nace en el Páramo de las Papas (Huila) y desemboca en Bocas de Ceniza (Barranquilla).' },
    { question: '¿En qué año ganó Colombia su única Copa América de fútbol?', answer: 2001, unit: '', note: 'Campeón invicto y sin recibir un solo gol, venciendo 1-0 a México en El Campín.' },
    { question: '¿Cuántos goles marcó Radamel Falcao con la Selección Colombia (récord histórico)?', answer: 36, unit: 'goles', note: 'El Tigre superó el récord histórico de Arnoldo Iguarán (25 goles).' },
    { question: '¿En qué año se inauguró el Metro de Medellín?', answer: 1995, unit: '', note: 'Entró en operación el 30 de noviembre de 1995 y es orgullo de la cultura paisa.' },
    { question: '¿Cuántos metros mide la Piedra del Peñol (Guatapé) desde su base hasta la cima?', answer: 220, unit: 'metros', note: 'Y hay que subir más de 700 escalones para llegar arriba a tomarse la foto.' },
    { question: '¿En qué año ganó Atlético Nacional su primera Copa Libertadores?', answer: 1989, unit: '', note: 'Derrotó a Olimpia en El Campín con René Higuita como figura en los penales.' },
    { question: '¿A cuántos grados centígrados hierve el agua en Bogotá (por la altura)?', answer: 92, unit: '°C', note: 'A nivel del mar hierve a 100 °C, pero a 2.640 metros hierve alrededor de los 92 °C.' },
    { question: '¿Qué edad tenía Diomedes Díaz cuando falleció en diciembre de 2013?', answer: 56, unit: 'años', note: 'Nació el 26 de mayo de 1957 y falleció el 22 de diciembre de 2013.' },
    { question: '¿Cuántos metros de altura tiene la Torre Colpatria en Bogotá?', answer: 196, unit: 'metros', note: 'Tiene 50 pisos y durante décadas fue el edificio más alto del país.' },
    { question: '¿En qué año descubrió Alexander Fleming la penicilina?', answer: 1928, unit: '', note: 'Un hongo accidental en una placa de Petri en Londres cambió la historia de la medicina.' },
    { question: '¿Cuántos huesos tiene el cuerpo humano adulto?', answer: 206, unit: 'huesos', note: 'Al nacer tenemos alrededor de 270, pero muchos se fusionan al crecer (¡ojalá los médicos no fallen!).' },
    { question: '¿Cuántas veces late aproximadamente un corazón humano sano en un solo día (en miles)?', answer: 100, unit: 'mil latidos', note: 'A ~70 latidos por minuto son unos 100.800 latidos diarios sin pedir vacaciones.' },
    { question: '¿En qué año se estrenó la película animada "Encanto" de Disney inspirada en Colombia?', answer: 2021, unit: '', note: 'Ganó el Premio Óscar a Mejor Película Animada en 2022.' },
    { question: '¿Cuántos kilómetros hay aproximadamente por carretera entre Bogotá y Medellín?', answer: 415, unit: 'km', note: 'Aunque en el mapa parece cerca, las montañas hacen que el viaje tome entre 8 y 10 horas.' },
    { question: '¿En qué año rompió Usain Bolt el récord mundial de los 100 metros planos (9.58s)?', answer: 2009, unit: '', note: 'Lo logró en el Campeonato Mundial de Atletismo en Berlín.' },
    { question: '¿Cuántas teclas tiene un piano estándar completo?', answer: 88, unit: 'teclas', note: '52 teclas blancas y 36 teclas negras.' },
    { question: '¿En qué año lanzó Carlos Vives el álbum "Clásicos de la Provincia" (con La Gota Fría)?', answer: 1993, unit: '', note: 'Revolucionó el vallenato fusionándolo con rock y pop.' },
    { question: '¿En qué año salió el primer episodio de Los Simpson en televisión?', answer: 1989, unit: '', note: 'El especial navideño se estrenó el 17 de diciembre de 1989.' },
    { question: '¿Cuántos países soberanos existen en América del Sur?', answer: 12, unit: 'países', note: '12 países independientes (Guayana Francesa es territorio de ultramar de Francia).' },
    { question: '¿Cuántos metros exactamente mide una maratón olímpica oficial?', answer: 42195, unit: 'metros', note: '42 kilómetros y 195 metros exactos desde los Juegos de Londres 1908.' },
    { question: '¿En qué año se estrenó "Pedro el Escamoso" por primera vez en Colombia?', answer: 2001, unit: '', note: 'Fue un fenómeno de audiencia en Colombia y toda América Latina.' }
  ],

  /* ------------------------------------------------------------------------
     3. LA BOMBA DE TIEMPO (36 categorías rápidas, con sabor criollo + salud + chismes)
     ------------------------------------------------------------------------ */
  bomb: [
    'Marcas de cerveza (colombianas o importadas)',
    'Comidas típicas colombianas',
    'Excusas clásicas para llegar tarde al turno o a la oficina',
    'Canciones de Diomedes Díaz o Joe Arroyo',
    'Cosas que NO pueden faltar en un buen asado',
    'Medicamentos que todo colombiano se automedica',
    'Ciudades o pueblos turísticos de Colombia',
    'Canciones de reggaetón viejito (2004–2012)',
    'Cosas que dices cuando estás enguayabado en el trabajo',
    'Especialidades médicas o del área de la salud',
    'Excusas absurdas que dan los pacientes en urgencias',
    'Marcas de aguardiente, ron o licor',
    'Excusas para pedir incapacidad o permiso laboral',
    'Jugadores históricos de la Selección Colombia',
    'Cosas que NO deberías hacer en la oficina o consultorio (pero alguien ha hecho)',
    'Artistas de salsa clásica o romántica',
    'Platos o picadas de fritanguería colombiana',
    'Apodos sospechosos para guardar un "ganado" en WhatsApp',
    'Señales de que un compañero llegó borracho o trasnochado al turno',
    'Novelas colombianas famosas',
    'Canciones que se cantan a grito herido a las 2:00 a.m.',
    'Objetos que siempre se pierden en la oficina o el hospital',
    'Cosas que haces cuando llega el jefe o el especialista de sorpresa',
    'Equipos del fútbol profesional colombiano',
    'Refranes o dichos de mamá colombiana',
    'Frutas tropicales que se consiguen en Colombia',
    'Motivos por los que alguien termina con su pareja',
    'Lugares donde alguien se puede esconder para dormir en horario laboral',
    'Cantantes de vallenato famosos',
    'Snacks o mecato colombiano (Chocoramo, De Todito...)',
    'Mentiras que dice alguien que tiene más de una pareja',
    'Bandas de rock en español',
    'Cosas que pasan en la fiesta de fin de año del trabajo',
    'Remedios caseros colombianos que recomiendan las abuelas',
    'Groserías o expresiones bien colombianas',
    'Cosas que jamás dirías en una reunión con Recursos Humanos'
  ],

  /* ------------------------------------------------------------------------
     4. ¿QUIÉN ES MÁS PROBABLE QUE...? (40 frases: 20 tranqui + 20 picante)
     Integra los chismes anónimos del parche + guiños médicos/salud.
     ------------------------------------------------------------------------ */
  likely: [
    // 20 TRANQUI
    { text: '¿Quién es más probable que llegue tarde incluso a su propio asado?', spicy: false },
    { text: '¿Quién es más probable que se quede dormido primero hoy (con cara de post-turno)?', spicy: false },
    { text: '¿Quién es más probable que arme el mejor chisme antes de que acabe la noche?', spicy: false },
    { text: '¿Quién es más probable que diga "yo me tomo solo una" y sea el último en irse?', spicy: false },
    { text: '¿Quién es más probable que tenga la letra más ilegible de todo este grupo?', spicy: false },
    { text: '¿Quién es más probable que se robe la mejor presa de carne directo de la parrilla?', spicy: false },
    { text: '¿Quién es más probable que termine formulando acetaminofén o suero para el guayabo mañana?', spicy: false },
    { text: '¿Quién es más probable que sobreviva primero en un apocalipsis zombi?', spicy: false },
    { text: '¿Quién es más probable que se pierda incluso usando Google Maps o Waze?', spicy: false },
    { text: '¿Quién es más probable que se gaste la quincena el mismo día que le pagan?', spicy: false },
    { text: '¿Quién es más probable que deje en visto en WhatsApp por tres días y responda "ay, estaba en turno"?', spicy: false },
    { text: '¿Quién es más probable que se ría en el momento más serio de una reunión o entrega de turno?', spicy: false },
    { text: '¿Quién es más probable que se vuelva viral en TikTok haciendo una bobada?', spicy: false },
    { text: '¿Quién es más probable que olvide dónde parqueó el carro o dónde dejó el celular?', spicy: false },
    { text: '¿Quién es más probable que le diga a la familia "eso no es nada" cuando le preguntan por un síntoma en el asado?', spicy: false },
    { text: '¿Quién es más probable que diga "yo invito" y a la hora de pagar desaparezca para el baño?', spicy: false },
    { text: '¿Quién es más probable que tome más tinto al día que agua?', spicy: false },
    { text: '¿Quién es más probable que mande un audio de WhatsApp de 6 minutos?', spicy: false },
    { text: '¿Quién es más probable que empiece la dieta y el gimnasio "el próximo lunes" desde el 2022?', spicy: false },
    { text: '¿Quién es más probable que termine manejando el parlante y poniendo vallenato a todo volumen?', spicy: false },

    // 20 PICANTE (Chismes reales del grupo + hospital/oficina con total anonimato)
    { text: '¿Quién es más probable que ya haya "salado" la oficina o el cuarto de descanso (o esté haciendo fila para hacerlo)?', spicy: true },
    { text: '¿Quién es más probable que haya llegado borracho o prendido a trabajar haciéndose el muy serio y profesional?', spicy: true },
    { text: '¿Quién es más probable que haya llegado drogado o volado al trabajo jurando que nadie le notó nada?', spicy: true },
    { text: '¿Quién es más probable que tenga más de una pareja al tiempo y maneje horarios como si fuera cuadro de turnos?', spicy: true },
    { text: '¿Quién es más probable que siga derecho de la rumba directo al trabajo o al turno con la misma ropa?', spicy: true },
    { text: '¿Quién es más probable que tenga a alguien guardado en WhatsApp como "Laboratorio", "Jefe" o "Juan Mecánico"?', spicy: true },
    { text: '¿Quién es más probable que mande un mensaje bien pasado de tono al grupo del trabajo por error?', spicy: true },
    { text: '¿Quién es más probable que tenga un cuento o romance secreto dentro del trabajo y crea que nadie sospecha?', spicy: true },
    { text: '¿Quién es más probable que consiga o invente una incapacidad médica solo porque la rumba estuvo muy pesada?', spicy: true },
    { text: '¿Quién es más probable que termine escribiéndole al ex hoy a las 3:00 a.m.?', spicy: true },
    { text: '¿Quién es más probable que salga hoy del asado con un chisme nuevo y jugoso de alguien de esta mesa?', spicy: true },
    { text: '¿Quién es más probable que haya borrado chats comprometedores antes de entrar a este asado?', spicy: true },
    { text: '¿Quién es más probable que diga "es solo un colega del trabajo" y claramente haya historia ahí?', spicy: true },
    { text: '¿Quién es más probable que se pierda 40 minutos en horario laboral y vuelva con cara de "estaba resolviendo un caso"?', spicy: true },
    { text: '¿Quién es más probable que entre a la oficina con gafas oscuras, menta y gotas para los ojos disimulando la noche anterior?', spicy: true },
    { text: '¿Quién es más probable que termine en un "after" a las 5:00 a.m. diciendo "tranquilos que yo mañana rindo"?', spicy: true },
    { text: '¿Quién es más probable que tenga más anécdotas censuradas que jamás podría contarle a Recursos Humanos?', spicy: true },
    { text: '¿Quién es más probable que se encierre en una oficina o consultorio "revisando informes" con seguro puesto?', spicy: true },
    { text: '¿Quién es más probable que haya protagonizado un triángulo amoroso estilo novela de hospital?', spicy: true },
    { text: '¿Quién es más probable que se haga el más sano en este juego cuando tiene el prontuario más largo del parche?', spicy: true }
  ],

  /* ------------------------------------------------------------------------
     5. YO NUNCA NUNCA (44 frases: 22 tranqui + 22 picante)
     ------------------------------------------------------------------------ */
  never: [
    // 22 TRANQUI
    { text: 'Yo nunca nunca he dicho "ya voy saliendo" cuando todavía ni me había bañado.', spicy: false },
    { text: 'Yo nunca nunca me he quedado dormido en una reunión, clase o entrega de turno.', spicy: false },
    { text: 'Yo nunca nunca he fingido que se me cayó el internet o la señal para colgar una llamada.', spicy: false },
    { text: 'Yo nunca nunca me he comido algo de la nevera del trabajo que no era mío.', spicy: false },
    { text: 'Yo nunca nunca he recomendado un remedio o medicamento que yo mismo NO me tomo juicioso.', spicy: false },
    { text: 'Yo nunca nunca me he reído de un chiste del jefe solo por compromiso.', spicy: false },
    { text: 'Yo nunca nunca he stalkeado a alguien en redes y le di "me gusta" sin querer a una foto del 2019.', spicy: false },
    { text: 'Yo nunca nunca he escrito algo tan rápido que ni yo mismo entendí mi propia letra después.', spicy: false },
    { text: 'Yo nunca nunca he buscado un síntoma propio en Google y terminado convencido de que era gravísimo.', spicy: false },
    { text: 'Yo nunca nunca he usado la excusa del trancón cuando en realidad me quedé dormido.', spicy: false },
    { text: 'Yo nunca nunca he hablado mal de alguien y justo esa persona estaba detrás o leyendo.', spicy: false },
    { text: 'Yo nunca nunca he diagnosticado o dado consulta gratis a un familiar en plena reunión familiar.', spicy: false },
    { text: 'Yo nunca nunca he mandado un pantallazo del chat a la MISMA persona a la que le tomé el pantallazo.', spicy: false },
    { text: 'Yo nunca nunca me he escondido en el trabajo para tomarme una siesta de 15 minutos.', spicy: false },
    { text: 'Yo nunca nunca he puesto una alarma a las 5:30 a.m. y la he pospuesto seis veces seguidas.', spicy: false },
    { text: 'Yo nunca nunca he prometido "no vuelvo a tomar" un domingo enguayabado.', spicy: false },
    { text: 'Yo nunca nunca he fingido estar concentradísimo mirando el computador cuando pasa el jefe.', spicy: false },
    { text: 'Yo nunca nunca me he llevado para la casa un esfero, tapa-bocas o algo chiquito del trabajo "por descuido".', spicy: false },
    { text: 'Yo nunca nunca he dicho "a mí no me importa el chisme, pero cuente pues".', spicy: false },
    { text: 'Yo nunca nunca me he quemado la lengua con un buñuelo, una empanada o un tinto por ansioso.', spicy: false },
    { text: 'Yo nunca nunca he sobrevivido un día laboral completo a punta de puro café y fe.', spicy: false },
    { text: 'Yo nunca nunca me he arrepentido de ir a un plan apenas llegué y busqué cómo volarme temprano.', spicy: false },

    // 22 PICANTE (Chismes reales del grupo + ambiente salud/oficina, 100% anónimos)
    { text: 'Yo nunca nunca he "salado" la oficina o un espacio del trabajo (o estado a milímetros de hacerlo).', spicy: true },
    { text: 'Yo nunca nunca he llegado borracho o prendido a trabajar tratando de actuar 100% profesional.', spicy: true },
    { text: 'Yo nunca nunca he llegado drogado o volado al trabajo pensando que nadie lo notaba.', spicy: true },
    { text: 'Yo nunca nunca he tenido más de una pareja al mismo tiempo.', spicy: true },
    { text: 'Yo nunca nunca he seguido derecho de una rumba directo al trabajo o al turno sin pasar por mi casa.', spicy: true },
    { text: 'Yo nunca nunca he tenido un cuento, beso o romance secreto con alguien del trabajo.', spicy: true },
    { text: 'Yo nunca nunca he usado o pedido una incapacidad médica cuando en realidad tenía un guayabo mortal.', spicy: true },
    { text: 'Yo nunca nunca he guardado a alguien en mis contactos con un nombre falso para que no sospechen.', spicy: true },
    { text: 'Yo nunca nunca he borrado chats completos de WhatsApp antes de llegar a casa o antes de prestar el celular.', spicy: true },
    { text: 'Yo nunca nunca me he escapado en horario laboral diciendo que iba a una "diligencia" y terminé en otro plan.', spicy: true },
    { text: 'Yo nunca nunca me he acostado con alguien cuyo nombre completo me tocó averiguar después.', spicy: true },
    { text: 'Yo nunca nunca le he mentido a mi pareja diciendo "estoy de turno / trabajando hasta tarde" cuando estaba de parche.', spicy: true },
    { text: 'Yo nunca nunca he entrado a trabajar con gafas oscuras, chicle o gotas para los ojos disimulando la noche anterior.', spicy: true },
    { text: 'Yo nunca nunca he besado a más de una persona en la misma noche.', spicy: true },
    { text: 'Yo nunca nunca he mandado o recibido fotos subidas de tono estando en la oficina o en pleno turno.', spicy: true },
    { text: 'Yo nunca nunca he vuelto con un ex después de jurarle a todos mis amigos que jamás volvería.', spicy: true },
    { text: 'Yo nunca nunca he puesto el celular boca abajo y sin vista previa para que nadie vea quién escribe.', spicy: true },
    { text: 'Yo nunca nunca me he tomado un trago a escondidas antes o durante la jornada laboral.', spicy: true },
    { text: 'Yo nunca nunca he sido el "cacho" o el "plan B" de alguien sabiéndolo perfectamente.', spicy: true },
    { text: 'Yo nunca nunca me he arrepentido al día siguiente de lo que hice en una fiesta o integración del trabajo.', spicy: true },
    { text: 'Yo nunca nunca he tenido que inventar una excusa absurda porque casi me pillan en plena vuelta.', spicy: true },
    { text: 'Yo nunca nunca he dicho "yo nunca nunca" en este juego cuando en realidad SÍ lo hice.', spicy: true }
  ],

  /* ------------------------------------------------------------------------
     6. DILO SIN DECIRLO — TABÚ 60s (36 tarjetas criollas + salud + oficina)
     ------------------------------------------------------------------------ */
  taboo: [
    { word: 'BANDEJA PAISA', forbidden: ['Fríjoles', 'Chicharrón', 'Medellín', 'Huevo'] },
    { word: 'GUAYABO', forbidden: ['Resaca', 'Tomar', 'Borracho', 'Cabeza'] },
    { word: 'TURNO DE 24 HORAS', forbidden: ['Hospital', 'Dormir', 'Médico', 'Noche'] },
    { word: 'AGUARDIENTE', forbidden: ['Licor', 'Anís', 'Tapa', 'Trago'] },
    { word: 'CHOCORAMO', forbidden: ['Ponqué', 'Chocolate', 'Naranja', 'Ramo'] },
    { word: 'LETRA DE MÉDICO', forbidden: ['Fórmula', 'Entender', 'Escribir', 'Fea'] },
    { word: 'SHAKIRA', forbidden: ['Barranquilla', 'Caderas', 'Cantante', 'Piqué'] },
    { word: 'DIOMEDES DÍAZ', forbidden: ['Vallenato', 'Cacique', 'Cantante', 'Diente'] },
    { word: 'BETTY LA FEA', forbidden: ['Novela', 'Ecomoda', 'Armando', 'Gafas'] },
    { word: 'SALAR LA OFICINA', forbidden: ['Trabajo', 'Sexo', 'Mala suerte', 'Compañeros'] },
    { word: 'SEGUIR DERECHO', forbidden: ['Dormir', 'Fiesta', 'Amanecer', 'Trabajo'] },
    { word: 'ACETAMINOFÉN', forbidden: ['Pastilla', 'Dolor', 'Fiebre', 'EPS'] },
    { word: 'EMPANADA', forbidden: ['Ají', 'Frita', 'Carne', 'Papa'] },
    { word: 'EL PIBE VALDERRAMA', forbidden: ['Pelo', 'Fútbol', 'Selección', 'Mono'] },
    { word: 'INCAPACIDAD MÉDICA', forbidden: ['Doctor', 'Trabajo', 'Enfermo', 'Excusa'] },
    { word: 'MOZO / MOZA', forbidden: ['Amante', 'Pareja', 'Infiel', 'Cachos'] },
    { word: 'CÓDIGO AZUL', forbidden: ['Paro', 'Urgencias', 'Reanimar', 'Hospital'] },
    { word: 'ASADO', forbidden: ['Carne', 'Carbón', 'Parrilla', 'Fuego'] },
    { word: 'AJIACO', forbidden: ['Sopa', 'Papa', 'Pollo', 'Bogotá'] },
    { word: 'KAROL G', forbidden: ['Bichota', 'Reggaetón', 'Medellín', 'Cantante'] },
    { word: 'DAR PAPAYA', forbidden: ['Oportunidad', 'Robar', 'Descuido', 'Fruta'] },
    { word: 'TRANSMILENIO', forbidden: ['Bus', 'Bogotá', 'Rojo', 'Estación'] },
    { word: 'CARTAGENA', forbidden: ['Playa', 'Muralla', 'Mar', 'Calor'] },
    { word: 'CAFÉ COLOMBIANO', forbidden: ['Tinto', 'Juan Valdez', 'Mañana', 'Grano'] },
    { word: 'GANADO (EN WHATSAPP)', forbidden: ['Pretendientes', 'Chats', 'Coquetear', 'Opciones'] },
    { word: 'FONENDOSCOPIO', forbidden: ['Escuchar', 'Corazón', 'Cuello', 'Pulmones'] },
    { word: 'BUÑUELO', forbidden: ['Navidad', 'Queso', 'Frito', 'Natilla'] },
    { word: 'SÁBADOS FELICES', forbidden: ['Chistes', 'Caracol', 'Humor', 'Televisión'] },
    { word: 'JAMES RODRÍGUEZ', forbidden: ['Diez', 'Fútbol', 'Mundial', 'Zurda'] },
    { word: 'QUINCENA', forbidden: ['Pago', 'Sueldo', 'Plata', 'Quince'] },
    { word: 'POLA', forbidden: ['Cerveza', 'Fría', 'Tomar', 'Botella'] },
    { word: 'RECURSOS HUMANOS', forbidden: ['Despedir', 'Oficina', 'Regaño', 'Empresa'] },
    { word: 'CARNAVAL DE BARRANQUILLA', forbidden: ['Marimonda', 'Fiesta', 'Febrero', 'Disfraz'] },
    { word: 'LLEGAR PRENDIDO', forbidden: ['Borracho', 'Trago', 'Alegre', 'Alcohol'] },
    { word: 'GABRIEL GARCÍA MÁRQUEZ', forbidden: ['Nobel', 'Macondo', 'Escritor', 'Libro'] },
    { word: 'AREPA', forbidden: ['Maíz', 'Queso', 'Desayuno', 'Redonda'] }
  ],

  /* ------------------------------------------------------------------------
     7. VERDADERO O FALSO EXPRESS (30 afirmaciones verificadas)
     ------------------------------------------------------------------------ */
  truefalse: [
    { statement: 'Colombia es el país con mayor diversidad de especies de aves en todo el mundo.', isTrue: true, explanation: '¡Verdadero! Colombia alberga más de 1.900 especies de aves, líder absoluto mundial.' },
    { statement: 'El café es una planta originaria de las montañas de Colombia.', isTrue: false, explanation: '¡Falso! El café es originario de Etiopía (África) y llegó a América en el siglo XVIII.' },
    { statement: 'Colombia tiene costas tanto en el Océano Pacífico como en el Mar Caribe.', isTrue: true, explanation: '¡Verdadero! Es el único país de Suramérica con costas en ambos mares.' },
    { statement: 'La cicatrización de una herida en la lengua suele ser más lenta que en la piel del brazo.', isTrue: false, explanation: '¡Falso! La mucosa oral sana muchísimo más rápido gracias a su alta vascularización y la saliva.' },
    { statement: 'El aguardiente tradicional colombiano obtiene su sabor característico del anís.', isTrue: true, explanation: '¡Verdadero! Se elabora a partir de alcohol de caña de azúcar mezclado con esencia de anís.' },
    { statement: 'Un pulpo tiene tres corazones y la sangre de color azul.', isTrue: true, explanation: '¡Verdadero! Dos corazones bombean a las branquias, uno al cuerpo, y usa hemocianina con cobre.' },
    { statement: 'Bogotá es la capital más alta de toda Suramérica.', isTrue: false, explanation: '¡Falso! Quito (2.850 m) y La Paz (3.640 m) están a mayor altitud que Bogotá (2.640 m).' },
    { statement: 'Los humanos compartimos aproximadamente el 50% de nuestro ADN con el banano.', isTrue: true, explanation: '¡Verdadero! Muchos genes celulares fundamentales se comparten entre casi todos los seres vivos.' },
    { statement: 'La Gran Muralla China se puede ver fácilmente a simple vista desde la Luna.', isTrue: false, explanation: '¡Falso! Es un mito famoso; los astronautas han confirmado que no se distingue desde la Luna.' },
    { statement: 'La cumbia colombiana mezcla raíces indígenas, africanas y españolas.', isTrue: true, explanation: '¡Verdadero! Gaita indígena, tambores africanos y vestuario/versos con influencia española.' },
    { statement: 'El primer equipo colombiano en ganar la Copa Libertadores fue Millonarios.', isTrue: false, explanation: '¡Falso! Fue Atlético Nacional en 1989 (y repitió en 2016; Once Caldas ganó en 2004).' },
    { statement: 'La miel natural de abejas prácticamente nunca se daña ni se pudre si está bien sellada.', isTrue: true, explanation: '¡Verdadero! Su baja humedad y pH ácido impiden el crecimiento bacteriano por miles de años.' },
    { statement: 'El pico más alto de Colombia está ubicado en la cordillera de los Andes.', isTrue: false, explanation: '¡Falso! Está en la Sierra Nevada de Santa Marta, un macizo independiente de los Andes.' },
    { statement: 'Es físicamente imposible estornudar con los ojos abiertos o se te salen de las órbitas.', isTrue: false, explanation: '¡Falso! Aunque el reflejo suele cerrarlos, la presión no saca los globos oculares.' },
    { statement: 'Colombia es el mayor productor mundial de esmeraldas de alta calidad.', isTrue: true, explanation: '¡Verdadero! Minas como Muzo y Chivor en Boyacá producen las esmeraldas más cotizadas del planeta.' },
    { statement: 'Las jirafas tienen más vértebras en el cuello que los seres humanos.', isTrue: false, explanation: '¡Falso! Ambos tenemos exactamente 7 vértebras cervicales; las de la jirafa simplemente son enormes.' },
    { statement: 'Shakira ha actuado en tres ceremonias distintas de la Copa Mundial de la FIFA.', isTrue: true, explanation: '¡Verdadero! Cantó en Alemania 2006, Sudáfrica 2010 ("Waka Waka") y Brasil 2014 ("La La La").' },
    { statement: 'El tomate, botánicamente hablando, es una fruta y no una verdura.', isTrue: true, explanation: '¡Verdadero! Nace de la flor de la planta y contiene semillas, igual que el aguacate.' },
    { statement: 'El Estadio Metropolitano de Barranquilla es el estadio más grande de Colombia por capacidad.', isTrue: true, explanation: '¡Verdadero! Supera los 46.000 espectadores, por encima del Atanasio Girardot y El Campín.' },
    { statement: 'Tomar café negro bien cargado acelera la eliminación del alcohol en la sangre.', isTrue: false, explanation: '¡Falso! La cafeína solo te despierta un poco, pero el metabolismo hepático del alcohol no se acelera.' },
    { statement: 'En Colombia el 20 de julio se celebra el Grito de Independencia de 1810.', isTrue: true, explanation: '¡Verdadero! Todo estalló en Santafé con el famoso episodio del Florero de Llorente.' },
    { statement: 'Los tiburones no tienen ni un solo hueso en todo su cuerpo.', isTrue: true, explanation: '¡Verdadero! Su esqueleto está formado completamente por cartílago.' },
    { statement: 'Cali fue fundada antes que Bogotá.', isTrue: true, explanation: '¡Verdadero! Cali fue fundada en 1536 por Sebastián de Belalcázar; Bogotá en 1538.' },
    { statement: 'El hueso más pequeño del cuerpo humano se encuentra dentro del oído.', isTrue: true, explanation: '¡Verdadero! Es el estribo, ubicado en el oído medio, y mide apenas unos 3 milímetros.' },
    { statement: 'Gabriel García Márquez nació en Aracataca, departamento del Magdalena.', isTrue: true, explanation: '¡Verdadero! Aracataca inspiró el universo mágico de Macondo en "Cien años de soledad".' },
    { statement: 'El país con más pirámides en el mundo es Egipto.', isTrue: false, explanation: '¡Falso! Sudán tiene más de 200 pirámides nubias, superando a Egipto.' },
    { statement: 'El tejo (turmequé) es oficialmente el deporte nacional de Colombia por ley.', isTrue: true, explanation: '¡Verdadero! Fue declarado deporte nacional mediante la Ley 613 del año 2000.' },
    { statement: 'Los delfines duermen con un ojo abierto y solo la mitad del cerebro descansando.', isTrue: true, explanation: '¡Verdadero! Así pueden seguir subiendo a respirar y vigilando depredadores.' },
    { statement: 'La bandera de Colombia tiene las tres franjas exactamente del mismo tamaño.', isTrue: false, explanation: '¡Falso! La franja amarilla ocupa la mitad superior (50%), mientras azul y rojo tienen 25% cada una.' },
    { statement: 'El sonido viaja más rápido debajo del agua que en el aire.', isTrue: true, explanation: '¡Verdadero! En el agua viaja más de 4 veces más rápido porque las moléculas están más juntas.' }
  ],

  /* ------------------------------------------------------------------------
     8. CANTA O TOMA (30 tarjetas: 15 Completa la letra + 15 Reto de palabra)
     ------------------------------------------------------------------------ */
  sing: [
    // 15 Completa la letra
    {
      mode: 'lyric',
      artist: 'Joe Arroyo — La Rebelión',
      prompt: '«En los años mil seiscientos, cuando el tirano mandó...»',
      answer: '«...las calles de Cartagena, aquella historia vivió.»'
    },
    {
      mode: 'lyric',
      artist: 'Grupo Niche — Cali Pachanguero',
      prompt: '«De la caña salen cosas buenas, como el aguardiente y la...»',
      answer: '«...panela / ¡Cali pachanguero, Cali luz de un nuevo cielo!»'
    },
    {
      mode: 'lyric',
      artist: 'Diomedes Díaz — Sin Medir Distancias',
      prompt: '«La herida que siempre llevo en el alma no cicatriza...»',
      answer: '«...inevitable me marca la pena que es infinita.»'
    },
    {
      mode: 'lyric',
      artist: 'Carlos Vives — La Gota Fría',
      prompt: '«Acordate Moralitos de aquel día que estuviste en Urumita...»',
      answer: '«...y no quisiste hacer parada.»'
    },
    {
      mode: 'lyric',
      artist: 'Binomio de Oro — Olvídala',
      prompt: '«Olvídala, mejor olvídala, arráncala de ti...»',
      answer: '«...que ya tiene otro amor.»'
    },
    {
      mode: 'lyric',
      artist: 'Los Diablitos — Los Caminos de la Vida',
      prompt: '«Los caminos de la vida no son como yo pensaba...»',
      answer: '«...como los imaginaba, no son como yo creía.»'
    },
    {
      mode: 'lyric',
      artist: 'Shakira — Antología',
      prompt: '«Y fue por ti que escribí más de cien canciones...»',
      answer: '«...y hasta perdoné tus equivocaciones.»'
    },
    {
      mode: 'lyric',
      artist: 'Darío Gómez — Nadie es Eterno',
      prompt: '«Nadie es eterno en el mundo, ni teniendo un corazón...»',
      answer: '«...que tanto siente y suspira por la vida y el amor.»'
    },
    {
      mode: 'lyric',
      artist: 'Fruko y sus Tesos — El Preso',
      prompt: '«En el mundo en que yo vivo siempre hay cuatro esquinas...»',
      answer: '«...pero entre esquina y esquina siempre habrá lo mismo.»'
    },
    {
      mode: 'lyric',
      artist: 'Aterciopelados — Bolero Falaz',
      prompt: '«Estoy hasta la coronilla, tú no eres mi media costilla...»',
      answer: '«...ni la octava maravilla.»'
    },
    {
      mode: 'lyric',
      artist: 'Juanes — La Camisa Negra',
      prompt: '«Tengo la camisa negra, hoy mi amor está de luto...»',
      answer: '«...hoy tengo en el alma una pena y es por culpa de tu embrujo.»'
    },
    {
      mode: 'lyric',
      artist: 'Patricia Teherán — Tarde lo Conocí',
      prompt: '«¿Por qué tuvo que tener dueña este hombre que me enloquece...?»',
      answer: '«...ay, tarde lo conocí, pues él ya tiene su vida.»'
    },
    {
      mode: 'lyric',
      artist: 'Karol G — Tusa',
      prompt: '«Pero si le ponen la canción, le da una depresión tonta...»',
      answer: '«...llorando lo comienza a llamar, pero él la dejó en buzón.»'
    },
    {
      mode: 'lyric',
      artist: 'Sonora Dinamita — Se Me Perdió la Cadenita',
      prompt: '«Se me perdió la cadenita con el Cristo Nazareno...»',
      answer: '«...que tú me regalaste, Carmen, que tú me regalaste, amor.»'
    },
    {
      mode: 'lyric',
      artist: 'Pastor López — Traicionera',
      prompt: '«Mentirosa, te creí, y por ti perdí la calma...»',
      answer: '«...traicionera, te adoré, te entregué toda mi alma.»'
    },

    // 15 Reto de palabra (10 segundos)
    { mode: 'word', keyword: 'CORAZÓN', hint: 'Canta un pedazo real de cualquier canción que tenga la palabra CORAZÓN.' },
    { mode: 'word', keyword: 'CERVEZA / POLA', hint: 'Canta un pedazo real de una canción que mencione CERVEZA, licor o trago.' },
    { mode: 'word', keyword: 'NOCHE', hint: 'Canta cualquier canción que diga la palabra NOCHE.' },
    { mode: 'word', keyword: 'OLVIDO', hint: 'Canta un fragmento que diga OLVIDO u OLVIDAR.' },
    { mode: 'word', keyword: 'TRAICIÓN', hint: 'Canta un clásico de despecho que diga TRAICIÓN o TRAICIONERA.' },
    { mode: 'word', keyword: 'BESO', hint: 'Canta un pedazo de cualquier canción con la palabra BESO o BESAR.' },
    { mode: 'word', keyword: 'SOLTERO / A', hint: 'Canta un pedazo de canción que mencione estar SOLTERO o SOLTERA.' },
    { mode: 'word', keyword: 'LLORAR', hint: 'Canta un tema que tenga la palabra LLORAR o LÁGRIMAS.' },
    { mode: 'word', keyword: 'COLOMBIA / CALI', hint: 'Canta una canción que mencione a COLOMBIA o alguna ciudad colombiana.' },
    { mode: 'word', keyword: 'AMOR', hint: 'Fácil... ¡pero sin repetir canciones ya cantadas! Usa la palabra AMOR.' },
    { mode: 'word', keyword: 'FIESTA / RUMBA', hint: 'Canta un fragmento que hable de FIESTA, RUMBA o BAILAR.' },
    { mode: 'word', keyword: 'MENTIRA', hint: 'Canta un tema que diga MENTIRA o MENTIROSO/A.' },
    { mode: 'word', keyword: 'VIDA', hint: 'Canta cualquier canción que tenga la palabra VIDA.' },
    { mode: 'word', keyword: 'FUEGO', hint: 'Canta un pedazo de canción que diga FUEGO o CALOR.' },
    { mode: 'word', keyword: 'SOLA / SOLO', hint: 'Canta un fragmento de cualquier género con la palabra SOLO o SOLA.' }
  ],

  /* ------------------------------------------------------------------------
     9. CAOS EXPRESS — RETOS SIMULTÁNEOS PARA LOS 23 (30 retos)
     ------------------------------------------------------------------------ */
  chaos: [
    { title: '¡Alerta Azul!', text: 'El último en levantar y mostrar algo de color AZUL toma un sorbo.', spicy: false },
    { title: 'Batería Crítica', text: 'Todo el que tenga MENOS DE 30% de batería en su celular toma un sorbo. Quien tenga más batería reparte 1.', spicy: false },
    { title: 'Team Negro', text: 'Todos los que tengan puesta una prenda NEGRA brindan juntos y toman un sorbo.', spicy: false },
    { title: 'Duelo con la Derecha', text: 'Piedra, papel o tijera a 1 ronda con la persona a tu DERECHA: el que pierda toma.', spicy: false },
    { title: 'Foto Peluda', text: 'El primero en mostrar una foto en su celular con un PERRO o GATO se salva y elige a 2 que tomen.', spicy: false },
    { title: 'Modo Estatua', text: '¡CONGELADOS! El primero que se mueva, parpadee exagerado o se ría en 10 segundos toma.', spicy: false },
    { title: 'Los del Celular', text: 'Quien tenga el celular EN LA MANO en este preciso instante toma un sorbo por adicto.', spicy: false },
    { title: 'Sobrevivientes de Madrugada', text: 'Todos los que tuvieron turno o madrugaron antes de las 6:00 a.m. esta semana brindan y toman.', spicy: false },
    { title: 'Fondo de Pantalla', text: 'Todo el que tenga una foto de su PAREJA, MASCOTA o HIJO como fondo de pantalla toma por tierno.', spicy: false },
    { title: 'Mismo Mes', text: 'Si cumples años en el mismo mes que alguien más aquí presente, brinden juntos y tomen.', spicy: false },
    { title: '¡A Cero Notificaciones!', text: 'Quien tenga MÁS mensajes sin leer en WhatsApp ahora mismo muestra el número y toma 2 sorbos.', spicy: false },
    { title: 'Cambio de Puesto', text: '¡A la de 3 todos cambian de silla o lugar! El último en acomodarse toma un sorbo.', spicy: false },
    { title: 'Manos Arriba', text: '¡El ÚLTIMO en levantar las dos manos hacia el cielo toma un sorbo ya!', spicy: false },
    { title: 'Billetera Colombiana', text: 'El primero en sacar un billete de $2.000 o $10.000 físico elige a 2 víctimas para que tomen.', spicy: false },
    { title: 'Team Tenis Blancos', text: 'Todos los que trajeron tenis o zapatos BLANCOS toman un sorbo (y cuidado se les ensucian).', spicy: false },
    { title: 'Duelo de Miradas', text: 'Mira a los ojos a la persona que tengas en frente: el primero que se ría toma un sorbo.', spicy: false },
    { title: 'El del Esfero', text: 'El primero en sacar un esfero o lapicero real de su bolsillo/bolso se salva y elige a 2 que tomen.', spicy: false },
    { title: 'Foto más Vieja', text: 'El que encuentre la foto más vieja en su galería (por fecha) elige a 2 personas que tomen.', spicy: false },
    { title: 'Nombre con "A"', text: 'Todos cuyo primer nombre empiece o termine en la letra "A" brindan y toman.', spicy: false },
    { title: 'Reloj o Smartwatch', text: 'Todo el que tenga puesto reloj, smartwatch o manilla en la muñeca izquierda toma un sorbo.', spicy: false },
    { title: 'Gafas Club', text: 'Todos los que usen gafas (formuladas o de sol hoy) hacen brindis VIP y toman.', spicy: false },
    { title: 'Palabra Prohibida', text: 'Durante los próximos 2 minutos nadie puede decir "NO" ni "SÍ". Quien caiga, toma.', spicy: false },
    { title: 'El Último en Tocar Madera', text: '¡El ÚLTIMO en tocar algo de madera o metal en este lugar toma un sorbo!', spicy: false },
    { title: 'Solteros vs Comprometidos', text: 'Votación rápida: el bando con MENOS gente en este asado (solteros o con pareja) toma junto.', spicy: false },
    { title: 'Risa Contagiosa', text: 'Nadie puede mostrar los dientes durante 15 segundos mientras todos se miran. El que sonría toma.', spicy: false },
    // 5 Picantes (se activan cuando el switch está en Picante)
    { title: 'Último Chat Borrado', text: 'Quien haya borrado un chat o conversación esta semana (¡sin mentir!) toma 2 sorbos en silencio.', spicy: true },
    { title: 'Chats Archivados', text: 'Quien tenga chats archivados o bloqueados con clave en WhatsApp toma un sorbo sospechoso.', spicy: true },
    { title: 'Sobrevivientes de Turno', text: 'Todos los que alguna vez hayan trabajado o pasado turno enguayabados brindan con orgullo y toman.', spicy: true },
    { title: 'Ex en Redes', text: 'Quien todavía siga a algún EX en Instagram, TikTok o Facebook toma un sorbo por nostálgico.', spicy: true },
    { title: 'Casi Me Confundo de Chat', text: 'Si alguna vez te escribieron dos personas al tiempo y casi te equivocas de conversación, ¡toma un sorbo ya!', spicy: true }
  ]
};
