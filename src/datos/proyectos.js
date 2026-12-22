const GH = 'https://github.com/David-Raffo/';

export default [
  {
    id: 'formalo', nombre: 'Formalo', color: '#8fd14f', sitio: [-35, 33], giro: 1.05, radio: 13,
    frase: 'Describes una pieza y sale lista para imprimir en 3D.',
    que: 'Un estudio de diseño 3D en el navegador. Escribes «una tuerca M8» o «hazla cuadrada», un agente de IA programa el modelo, el servidor lo comprueba y la pieza aparece en pantalla, lista para exportar en 3MF o STL.',
    problema: 'Diseñar una pieza sencilla exige saber usar un programa de CAD. Y si se la pides sin más a una IA, el resultado suele parecer correcto hasta que intentas imprimirlo.',
    como: [
      ['Escribe', 'La IA convierte tu frase en código, teniendo en cuenta tu impresora y la versión anterior.'],
      ['Comprueba', 'El servidor compila ese código. Si falla, se lo devuelve con el error exacto, hasta cuatro intentos.'],
      ['Revisa', 'Antes de darla por buena, busca trozos sueltos, piezas que flotan o agujeros que faltan.'],
      ['Ajusta', 'Cada medida se convierte en un deslizador que rehace la pieza al momento, sin gastar IA.']
    ],
    papel: 'Diseño y desarrollo, de principio a fin.',
    tecnologias: ['Node.js', 'JavaScript', 'Three.js', 'WebAssembly', 'Agentes de IA', 'Docker'],
    capturas: [['formalo-1', 'El estudio con una maceta: el chat, las medidas y el visor 3D'], ['formalo-2', 'El panel con todos los proyectos'], ['formalo-3', 'Los ajustes de la impresora']],
    codigo: GH + 'Formalo', accion: 'Imprimir una pieza'
  },
  {
    id: 'freerouter', nombre: 'FreeRouter', color: '#7b9cff', sitio: [37, 35], giro: -0.95, radio: 14,
    frase: 'Diecinueve proveedores de IA gratuitos detrás de una sola conexión.',
    que: 'Un enrutador compatible con la API de OpenAI. Conectas tu programa una vez y él decide, en cada petición, qué modelo gratuito responde mejor en ese momento.',
    problema: 'Los planes gratuitos tienen límites distintos y fallan sin avisar. Gestionar cuotas, errores y reintentos en cada programa cuesta más que usarlos.',
    como: [
      ['Filtra', 'Descarta los modelos sin cuota o que no sirven para lo que pides, como leer una imagen.'],
      ['Puntúa', 'Ordena el resto según prefieras rapidez, calidad o un punto medio, con velocidades medidas de verdad.'],
      ['Cambia de vía', 'Si el elegido falla, responde el siguiente. Quien hace la petición no nota nada.'],
      ['Aparta', 'El que falla queda en pausa un tiempo creciente, hasta un máximo de seis horas.']
    ],
    papel: 'Diseño y desarrollo, de principio a fin.',
    tecnologias: ['Node.js', 'TypeScript', 'Fastify', 'React', 'SQLite', 'Docker'],
    capturas: [['freerouter-1', 'Los modelos ordenados por velocidad, con datos medidos'], ['freerouter-2', 'El historial de peticiones y sus intentos'], ['freerouter-3', 'La pantalla para crear una clave eligiendo perfil y capacidades']],
    codigo: GH + 'FreeRouter', accion: 'Cortar la vía'
  },
  {
    id: 'contextchatbot', nombre: 'ContextChatbot', color: '#ffb03b', sitio: [-60, 6], giro: 1.3, radio: 10,
    frase: 'Un asistente que conoce tu web y atiende a quien entra.',
    que: 'Un chatbot con IA que se integra en cualquier web. La versión para empresas resuelve dudas y recoge contactos. La versión para tiendas consulta el catálogo, recomienda productos y los añade al carrito sin salir de la conversación.',
    problema: 'Quien no encuentra lo que busca se va. Y un chat genérico no ayuda: inventa respuestas o acaba hablando de cualquier cosa.',
    como: [
      ['Entiende', 'Lee la pregunta con el contexto de esa web en concreto.'],
      ['Busca', 'En la versión para tiendas consulta los productos de la base de datos antes de contestar.'],
      ['Se centra', 'Si le preguntan por otro asunto, lo reconoce y vuelve al tema.'],
      ['Sigue en pie', 'Si un modelo de IA no responde, contesta otro.']
    ],
    papel: 'Diseño y desarrollo de las dos versiones. Está en producción en dos webs.',
    tecnologias: ['n8n', 'RAG', 'PostgreSQL', 'OpenRouter', 'API'],
    capturas: [], accion: 'Descolgar el teléfono'
  },
  {
    id: 'chessados', nombre: 'Chessados', color: '#e8c48a', sitio: [-46, -28], giro: 0.9, radio: 19,
    frase: 'Un entrenador de ajedrez que sabe qué te toca practicar.',
    que: 'Una plataforma de entrenamiento que se instala en tu propio servidor. Combina partidas, problemas y lecciones, y cada día prepara una sesión a partir de tus resultados.',
    problema: 'Hay muchos sitios para jugar, pero pocos te dicen qué practicar. Sin esa guía se acaba repitiendo lo que ya sale bien.',
    como: [
      ['Mide', 'Lleva tu nivel por separado en táctica, partidas, finales y aperturas.'],
      ['Detecta', 'Encuentra tu tema más débil comparándote contigo, no con una media.'],
      ['Planifica', 'Monta la sesión del día según el tiempo que tengas.'],
      ['Repite', 'Los problemas que fallas vuelven a salir a los 1, 3, 7 y 21 días.']
    ],
    datos: [['78', 'lecciones'], ['1 millón', 'de problemas'], ['400 a 3000', 'de nivel del rival']],
    papel: 'Diseño y desarrollo, de principio a fin.',
    tecnologias: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Stockfish', 'Docker'],
    capturas: [['chessados-1', 'La sesión de hoy'], ['chessados-2', 'Una lección contada sobre el tablero'], ['chessados-3', 'Un problema de táctica']],
    codigo: GH + 'Chessados', accion: 'Volver a colocar las piezas'
  },
  {
    id: 'raflix', nombre: 'Raflix', color: '#f2a93b', sitio: [52, -6], giro: -1.2, radio: 17,
    frase: 'Ver una película juntos, cada uno en su casa.',
    que: 'Subes una película, compartes un enlace y la veis sincronizada. Si alguien pausa o cambia de escena, ocurre en todas las pantallas. Incluye chat, notas ancladas a un momento de la película y dibujo sobre la imagen.',
    problema: 'Ponerse de acuerdo por teléfono para darle al play a la vez no funciona: a los diez minutos, cada uno va por un sitio.',
    como: [
      ['Un solo reloj', 'El servidor marca el minuto de la película y todas las pantallas lo siguen.'],
      ['Se espera', 'Si a alguien se le corta la conexión, la película espera por él hasta 15 segundos.'],
      ['Convierte', 'Prepara cada vídeo para que se vea en cualquier navegador.'],
      ['Sin cuentas', 'Quien viene de invitado solo necesita el enlace.']
    ],
    papel: 'Todo el proyecto: idea, diseño, desarrollo y servidor.',
    tecnologias: ['TypeScript', 'React', 'Fastify', 'FFmpeg', 'Docker'],
    capturas: [], accion: 'Pausar la película'
  },
  {
    id: 'videotools', nombre: 'Video Tools', color: '#45b3c9', sitio: [33, -42], giro: -0.75, radio: 13,
    frase: 'Edición de vídeo en el navegador, con la potencia de tu servidor.',
    que: 'Un editor completo que no hay que instalar: corte, color, audio y exportación. El navegador trabaja con una copia ligera y el resultado final se genera a partir del original, a máxima calidad.',
    problema: 'Los vídeos de dron ocupan mucho y dejan el portátil bloqueado mientras se exportan. Quería editarlos desde cualquier sitio y que el trabajo pesado lo hiciera el servidor.',
    como: [
      ['Copia ligera', 'Al subir un vídeo se crea una versión pequeña para editar sin tirones.'],
      ['Edita', 'Cortes, velocidad, música y color, con 200 pasos para deshacer.'],
      ['Mide el color', 'La vista previa usa la misma tabla de color que el vídeo final.'],
      ['Exporta', 'El servidor aplica todo sobre el archivo original, que nunca se toca.']
    ],
    papel: 'Diseño y desarrollo, de principio a fin. Es la herramienta que uso para mis propios vídeos.',
    tecnologias: ['Python', 'FastAPI', 'FFmpeg', 'JavaScript', 'WebGL', 'SQLite', 'Docker'],
    capturas: [['videotools-1', 'El editor con la línea de tiempo y la exportación'], ['videotools-2', 'La corrección de color, con el antes y el después'], ['videotools-3', 'La línea de tiempo con cortes, velocidad y música']],
    codigo: GH + 'Videotools', accion: 'Cambiar el color de la isla'
  },
  {
    id: 'quitafondos', nombre: 'Quitafondos', color: '#a78bfa', sitio: [-18, -52], giro: 0.35, radio: 11,
    frase: 'Cincuenta fotos sin fondo de una vez, sin que salgan de tu equipo.',
    que: 'Arrastras las imágenes, eliges el acabado y las descargas todas juntas. Se instala en tu servidor y también tiene una versión que funciona por completo en el navegador.',
    problema: 'Los servicios habituales van foto a foto, cobran por la buena calidad y obligan a subir tus imágenes a sus servidores.',
    como: [
      ['Por separado', 'Cada foto se procesa por su cuenta: si una falla, se repite solo esa.'],
      ['Elige modelo', 'Hay cinco: general, de alta precisión, para personas, para ilustraciones y uno rápido.'],
      ['Sin rastro', 'Las fotos se procesan en memoria y nunca se guardan en el disco.'],
      ['Todo junto', 'Al terminar se descargan juntas en un ZIP.']
    ],
    papel: 'Idea, diseño y desarrollo.',
    tecnologias: ['Python', 'Flask', 'ONNX', 'JavaScript', 'Docker'],
    capturas: [['quitafondos-1', 'Tres fotos listas, con el comparador en cada una']],
    codigo: GH + 'Img-background-remover', accion: 'Quitar el fondo'
  },
  {
    id: 'albor', nombre: 'Albor', color: '#ff8a5c', sitio: [6, -64], giro: 0, radio: 10,
    frase: 'Un juego de escape en 3D dentro de un faro apagado.',
    que: 'Una aventura en primera persona que se juega en el navegador. Bajas a las bóvedas de un faro con un farol en la mano y resuelves puzles hasta encontrar el amanecer que alguien guardó allí.',
    problema: 'Quería comprobar hasta dónde puede llegar una web sin descargas. No hay imágenes, modelos ni sonidos guardados: todo se genera con código al entrar.',
    como: [
      ['Tres llamas', 'La ámbar alumbra, la verde descubre lo escrito y la azul quita lo que estorba.'],
      ['Seis salas', 'Con puzles que se cruzan entre ellas y pistas solo si las pides.'],
      ['En todas partes', 'Con teclado, con el móvil o con mando.'],
      ['Comprobado', 'Una prueba automática juega la partida completa para asegurar que siempre se puede terminar.']
    ],
    papel: 'Idea, historia, diseño y desarrollo.',
    tecnologias: ['Three.js', 'JavaScript', 'WebGL', 'Web Audio', 'Docker'],
    capturas: [['albor-1', 'La rotonda'], ['albor-2', 'El teatro de sombras'], ['albor-3', 'La llama verde descubre dibujos ocultos']],
    codigo: GH + 'albor-scape-room', accion: 'Encender el faro'
  },
  {
    id: 'quevemos', nombre: 'Qué vemos hoy', color: '#ff6f91', sitio: [61, 21], giro: -1.35, radio: 7, menor: true,
    frase: 'Cuentas qué te apetece ver y te propone películas.',
    que: 'Un buscador sin filtros ni géneros. Escribes «algo para ver con niños» y los carteles que encajan salen del montón, cada uno con su porcentaje de acierto.',
    problema: 'Elegir película lleva a veces más tiempo que verla.',
    como: [
      ['Pregunta', 'Una IA compara lo que has escrito con cada película de un catálogo de unas mil.'],
      ['Va enseñando', 'Los resultados aparecen según los encuentra, sin esperar al final.'],
      ['Alternativa', 'Si la IA no responde, ordena por texto, género, año y nota.']
    ],
    papel: 'Idea, diseño y desarrollo.',
    tecnologias: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    capturas: [['quevemos-1', 'El buscador y el montón de carteles']],
    codigo: GH + 'Que-vemos-hoy', accion: 'Pedir una recomendación'
  },
  {
    id: 'aprende', nombre: 'Aprende Ajedrez', color: '#c9a35c', sitio: [-67, -12], giro: 1.3, radio: 6, menor: true,
    frase: 'Una partida contra la máquina con un entrenador al lado.',
    que: 'Un ajedrez para quien empieza. Juegas una partida completa contra uno de los cinco niveles y, tras cada jugada, un entrenador la valora y te dice en qué fijarte.',
    problema: 'Perder contra una máquina enseña poco si nadie explica por qué.',
    como: [
      ['Motor propio', 'Las reglas y el rival están escritos desde cero, sin librerías de ajedrez.'],
      ['Rival humano', 'En los niveles bajos comete errores creíbles, para que se le pueda ganar.'],
      ['No se atasca', 'Calcula en segundo plano, así que la página nunca se queda congelada.']
    ],
    papel: 'Idea, diseño y desarrollo.',
    tecnologias: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'n8n'],
    capturas: [['aprende-1', 'Una partida con los comentarios del entrenador']],
    codigo: GH + 'aprende-ajedrez', accion: 'Hacer una jugada'
  },
  {
    id: 'pokemon', nombre: 'Pokémon Stat Master', color: '#ff5fa2', sitio: [20, -13], giro: -0.35, radio: 7, menor: true,
    frase: '¿Quién es más rápido? Ordénalos de memoria.',
    que: 'Un juego de partidas cortas. Aparecen seis Pokémon y una estadística, y hay que ordenarlos de mayor a menor sin ver los números. Incluye un modo competitivo de seis rondas y una clasificación.',
    problema: 'Es un proyecto por gusto: un juego de cinco minutos para retar a los amigos, hecho con datos reales y cuidando los detalles.',
    como: [
      ['Datos reales', 'Las cifras salen de una base de datos pública con todas las generaciones.'],
      ['Puntuación justa', 'Si dos empatan, vale cualquier orden.'],
      ['Pensado para el móvil', 'Se ordena tocando, y en el ordenador también arrastrando.']
    ],
    papel: 'Idea, diseño y desarrollo.',
    tecnologias: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    capturas: [['pokemon-1', 'Una ronda a medias'], ['pokemon-2', 'El menú']],
    codigo: GH + 'pokemon-stat-master', accion: 'Echar una partida'
  },
  {
    id: 'webs', nombre: 'Webs para clientes', color: '#5fc9a8', sitio: [40, 61], giro: -2.55, radio: 13, menor: true,
    frase: 'Webs y tiendas online para negocios muy distintos.',
    que: 'He trabajado en webs de arquitectura, hostelería, alimentación, coworking, deporte e industria. Unas presentan una empresa, otras venden y varias están en más de un idioma.',
    problema: 'Muchas webs de empresa cargan despacio, no aparecen en los buscadores o se han quedado sin nadie que las mantenga.',
    como: [
      ['Maquetar', 'Páginas y tiendas en WordPress, PrestaShop y Shopify, adaptadas a cada marca.'],
      ['Aligerar', 'Imágenes a su tamaño y una carga ordenada, para que la página responda antes.'],
      ['Programar', 'Complementos en PHP a medida cuando los que existen no bastan.'],
      ['Posicionar', 'SEO técnico para que los buscadores entiendan bien cada página.']
    ],
    papel: 'Maquetación, mantenimiento, complementos a medida y SEO técnico.',
    tecnologias: ['WordPress', 'PrestaShop', 'Shopify', 'PHP', 'JavaScript', 'SEO'],
    capturas: [], accion: 'Aligerar un barco'
  }
];
