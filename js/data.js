/* ==========================================================================
   DATA.JS  ·  ÚNICO ARCHIVO QUE NECESITAS EDITAR
   --------------------------------------------------------------------------
   1) CONFIG: textos generales, música, carta y mensaje final del día 24.
   2) DIAS: las 24 pruebas y sorpresas.

   TIPOS DE PRUEBA (campo "tipo"):
   - "test"    -> 3 "opciones" + "correcta" (copia EXACTA de una opción).
   - "texto"   -> ella escribe; "respuestas" = lista de respuestas válidas.
                  (Da igual mayúsculas, tildes y signos.)
   - "ordenar" -> "correcta" = la frase completa en orden correcto; la web
                  mezcla las palabras y ella las ordena tocándolas.

   FOTOS: por defecto la web busca
     assets/photos/day-01.jpg ... day-24.jpg  (fotos de vosotros)
     assets/gifts/day-01.jpg  ... day-24.jpg  (foto del regalo)
   Si quieres otro nombre/ruta, añade en ese día:  foto: "assets/photos/otra.jpg"
   o  regalo: "assets/gifts/otra.jpg".
   Los días marcados con ✏️ son preguntas PERSONALES: cámbialas por las vuestras.
   ========================================================================== */

const CONFIG = {
  anio: 2026,                       // Año del calendario
  zonaHoraria: "Europe/Madrid",     // Zona horaria para decidir "qué día es"
  titulo: "Calendario de Adviento 2026",
  dedicatoria: "Para la mejor novia del mundo", // ✏️
  musica: "assets/music/mariahcarey.mp3", // Pon aquí tu canción (o "" para quitar el botón)

  // FOTOS EN EL CALENDARIO (true = sí, false = no)
  fotoEnPuertas: true,    // Al completar un día, su puerta "revela" nuestra foto (el número siempre se ve)
  fotosFlotantes: true,   // Fotos nuestras que aparecen y desaparecen por la página (días completados)
  fotosFlotantesDe: "desbloqueados", // "desbloqueados" = fotos de los días ya disponibles; "completados" = solo de los días ya resueltos

  // PRUEBAS: pon un número (ej. 24) para desbloquear hasta ese día. null = fecha real.
  // También puedes probar con la dirección: index.html?dia=24
  diaPrueba: null,

  // DÍA 24 · Carta romántica (cada línea entre comillas es un párrafo) ✏️
  carta: [
    "Mi amor:",
    "Espero que te haya gustado este calendario de adviento que te he preparado.",
    "Gracias por cada momento vivido contigo y por los que nos quedan.",
    "Te quiero hoy, mañana y siempre.",
    "Te amo mucho miniña preciosa."
  ],
  // DÍA 24 · Mensaje final ✏️
  mensajeFinal: "¡Feliz Navidad, mi amor! 🎄❤️"
};

const DIAS = [
  {
    dia: 1, tipo: "test", pregunta: "¿Donde fue nuestra primera cita?",
    opciones: ["Montjuic", "Torre Baró", "En el mirador"], correcta: "Torre Baró", pista: "Casi se me cala el coche en subida",
    titulo: "Tu primera sorpresa", descripcion: "Un super Kinder Bueno",
  },
  {
    dia: 2, tipo: "texto", pregunta: "¿Donde fimos en nuestro primer viaje juntos?",
    respuestas: ["Madrid"], pista: "Me acople en el ultimo mometo.",
    titulo: "Regalo 2", descripcion: "Un super Funko Pop de Harry Potter"
  },
  {
    dia: 3, tipo: "ordenar", pregunta: "Ordena las palabras para formar la frase:",
    correcta: "Té amo, té adoro y te compro un loro", pista: "🦜",
    titulo: "Regalo 3", descripcion: "Una super florecilla de lego"
  },
  {
    dia: 4, tipo: "texto", pregunta: "¿Que tres emjis uso para darte las buenas noches?",
    respuestas: ["🤍🫶🏼💖"],
    titulo: "Regalo 4", descripcion: "Unos super calcetines calentitos"
  },
  {
    dia: 5, tipo: "test", pregunta: "¿Que dia oficialmente fuimos novios?",
    opciones: ["02/09", "01/09", "31/08"], correcta: "02/09", pista: "Hicimos lo mismo que la primera cita",
    titulo: "Regalo 5", descripcion: "Una super bolsa de ladrillos"
  },
  {
    dia: 6, tipo: "texto", pregunta: "¿Que animal habia en un guachinche que comimos en Tenerife?",
    respuestas: ["gallinas", "Gallinas"], pista: "Te dan mucho miedo.",
    titulo: "Regalo 6", descripcion: "Un super crema de manos"
  },
  {

    dia: 7, tipo: "test", pregunta: "¿Como se llama nuestra racha?",
    opciones: ["Pere Milla", "Pocholo", "Gordito"], correcta: "Pere Milla", pista: "Mi jugador favorito",
    titulo: "Regalo 7", descripcion: "Una super facial roller"
  },
  {
    dia: 8, tipo: "test", pregunta: "¿Que cenamos una noche en Londres?",
    opciones: ["McDonalds", "Xinolis", "Pizza"], correcta: "Xinolis", pista: "Tupper enorme",
    titulo: "Regalo 8", descripcion: "Unas super galletas de nutella"
  },
  {
    dia: 9, tipo: "texto", pregunta: "¿Los mejores tacos donde se comen?",
    respuestas: ["Tacos Galos", "tacos galos"], pista: "",
    titulo: "Regalo 9", descripcion: "Una super mascarilla para dedos"
  },
  {
    dia: 10, tipo: "texto", pregunta: "¿Que flores son las que mas te gustan?",
    respuestas: ["lirios", "los lirios"], pista: "",
    titulo: "Regalo 10", descripcion: "Unos super earPods"
  },
  {
    dia: 11, tipo: "test", pregunta: "¿Con que coche te fui a buscar la primera cita?",
    opciones: ["Bora", "Picasso", "el bora"], correcta: "Bora", pista: "",
    titulo: "Regalo 11", descripcion: "Una super bolsa de regaliz"
  },
  {
    dia: 12, tipo: "texto", pregunta: "¿Como te suelo llamar?",
    respuestas: ["Mi Pocholeta", "Mi Cachorrita"], pista: "Hay muchas formas",
    titulo: "Regalo 12", descripcion: "Unos super kojak"
  },
  {
    dia: 13, tipo: "texto", pregunta: "¿Que te regale el primer dia que nos vimos?",
    respuestas: ["la rosa", "una rosa"], pista: "Una florecilla",
    titulo: "Regalo 13", descripcion: "Un super Mini Verse"
  },
  {
    dia: 14, tipo: "test", pregunta: "¿A que cancion te conteste?",
    opciones: ["TLC", "Mapa de calor", "Foxy Eyes"], correcta: "Foxy Eyes",
    titulo: "Regalo 14", descripcion: "Una super bolsita de pikotas"
  },
  {
    dia: 15, tipo: "texto", pregunta: "¿Que decimos cuando no queremos hacer algo?",
    respuestas: ["imposible imposible"], pista: "la sotanita",
    titulo: "Regalo 15", descripcion: "Una super florecilla"
  },
  {
    dia: 16, tipo: "test", pregunta: "¿Cuantos viajes hemos hecho juntos?",
    opciones: ["10", "8", "12"], correcta: "10",
    titulo: "Regalo 16", descripcion: "Una super Reese's"
  },
  {
    dia: 17, tipo: "ordenar", pregunta: "Ordena",
    correcta: "Eres la novia mas mejor del mundo",
    titulo: "Regalo 17", descripcion: "Una super mascarilla para labios"
  },
  {
    dia: 18, tipo: "test", pregunta: "¿Cual es el proximo viaje mas tocho que queremos hacer?",
    opciones: ["Miami", "Los Angeles", "Japón"], correcta: "Japón", pista: "Mira que esta lejos",
    titulo: "Regalo 18", descripcion: "Un super squishiiii"
  },
  {
    dia: 19, tipo: "test", pregunta: "Que es lo que mas nos gusta hacer juntos",
    opciones: ["Comer", "ir al gym", "Ir de fiesta"], correcta: "Comer", pista: "Tenemos una lista de guardados",
    titulo: "Regalo 19", descripcion: "Una super bolsa de chocobooons"
  },
  {
    dia: 20, tipo: "test", pregunta: "Que cancion nos gusta mas escuchar",
    opciones: ["Do you Remember", "Superestrella", "Bailando por Ahi"], correcta: "Superestrella", pista: "Sant Climent",
    titulo: "Regalo 20", descripcion: "Una super mascarilla para las ojeras"
  },
  {
    dia: 21, tipo: "texto", pregunta: "Donde me llevas diciendo que te lleve desde verano",
    respuestas: ["Disney", "Disneyland Paris"], pista: "No vamos a ir",
    titulo: "Regalo 21", descripcion: "Un super blush de NYX"
  },
  {
    dia: 22, tipo: "ordenar", pregunta: "Ordena",
    correcta: "Te amo mucho mi corasonsito",
    titulo: "Regalo 22", descripcion: "Una super caja de muñecos de nieve de chocolate"
  },
  {
    dia: 23, tipo: "texto", pregunta: "Que hago siempre con las manos cuando me despido de ti",
    respuestas: ["🫶🏽"], pista: "Es un emoji",
    titulo: "Regalo 23", descripcion: "Una super mascarilla para las chichis"
  },
  {
    dia: 24, tipo: "texto", pregunta: "Última prueba: Cuantos besos te doy antes de irme",
    respuestas: ["3", "tres"], pista: "En sitios de la cara",
    titulo: "El gran regalo de Navidad", descripcion: "Una super cita por barcelona para ver las luces y cenar"
  }
];

// No toques esto: rellena las rutas de fotos por defecto (day-01.jpg ...).
DIAS.forEach(d => {
  const n = String(d.dia).padStart(2, "0");
  d.foto = d.foto || `assets/photos/day-${n}.jpg`;
  d.regalo = d.regalo || `assets/gifts/day-${n}.jpg`;
});
