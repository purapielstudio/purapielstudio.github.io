const CATEGORIAS = { facial: "Faciales", corporal: "Corporales", depilacion: "Depilación definitiva", pies: "Podología" };

// Cada bloque { ... } es un tratamiento.
// precio: número sin puntos (18000), o null para mostrar "Consultar".
// desde: true agrega "Desde" adelante del precio.
const TRATAMIENTOS = [
  { id: "limpieza", categoria: "facial", nombre: "Limpieza facial profunda", precio: null, desde: false,
    texto: "Ayuda a sacar puntos negros e impurezas y a que la piel se sienta más suave." },
  { id: "dermaplaning", categoria: "facial", nombre: "Dermaplaning", precio: null, desde: false,
    texto: "Retira el vello fino y las células muertas. La piel queda suave y luminosa." },
  { id: "peeling", categoria: "facial", nombre: "Peeling químico", precio: null, desde: false,
    texto: "Ayuda a mejorar la textura y el tono. El protocolo se adapta a tu piel." },
  { id: "exfoliacion", categoria: "corporal", nombre: "Exfoliación corporal", precio: null, desde: false,
    texto: "Renueva la piel de todo el cuerpo y la deja suave." },
  { id: "celulitis", categoria: "corporal", nombre: "Tratamiento para celulitis", precio: null, desde: false,
    texto: "Sesiones por zona para mejorar el aspecto de la piel." },
  { id: "spa", categoria: "corporal", nombre: "Spa relajante", precio: null, desde: false,
    texto: "Un rato para bajar un cambio, con aromaterapia." },
  { id: "depilacion", categoria: "depilacion", nombre: "Depilación definitiva", precio: null, desde: false,
    texto: "Se trabaja por zona y por sesiones. Consultá las promos vigentes." },
  { id: "podologia", categoria: "pies", nombre: "Podología", precio: null, desde: false,
    texto: "Limpieza y exfoliación profunda, callosidades y uñas encarnadas." },
];

// Cuestionario: cada zona lleva a una segunda pregunta, o directo a un tratamiento.
// ir: [recomendado, otra opción]
const ZONAS = [
  { nombre: "La cara", pregunta: "¿Qué te gustaría para tu cara?", opciones: [
    { nombre: "Sacar puntos negros", ir: ["limpieza"] },
    { nombre: "Sacar el vello fino", ir: ["dermaplaning", "limpieza"] },
    { nombre: "Mejorar el tono o la textura", ir: ["peeling", "dermaplaning"] },
    { nombre: "No sé, quiero cuidarla", ir: ["limpieza", "peeling"] },
  ] },
  { nombre: "El cuerpo", pregunta: "¿Qué te gustaría para tu cuerpo?", opciones: [
    { nombre: "Tener la piel más suave", ir: ["exfoliacion"] },
    { nombre: "Tratar la celulitis", ir: ["celulitis", "exfoliacion"] },
    { nombre: "Relajarme", ir: ["spa"] },
  ] },
  { nombre: "Los pies", ir: ["podologia"] },
  { nombre: "Depilación", ir: ["depilacion"] },
];
