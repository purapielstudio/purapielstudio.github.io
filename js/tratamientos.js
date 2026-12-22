const CATEGORIAS = { facial: "Faciales", corporal: "Corporales", depilacion: "Depilación definitiva", pies: "Podología" };

// Se muestra arriba de la lista cuando se ven los corporales.
const NOTA_CORPORALES = "Los corporales se cobran por sesión. Cuando dice “por zona”, las zonas son: abdomen y cintura, glúteos y muslos, o brazos y espalda.";

// Cada bloque { ... } es un tratamiento.
// precio: número sin puntos (18000), o null para mostrar "Consultar".
// unidad (opcional): lo que se lee debajo del precio, por ejemplo "por zona".
// desde (opcional): true agrega "Desde" adelante del precio.
const TRATAMIENTOS = [
  { id: "limpieza", categoria: "facial", nombre: "Limpieza facial profunda", precio: null,
    texto: "Ayuda a sacar puntos negros e impurezas y a que la piel se sienta más suave." },
  { id: "dermaplaning", categoria: "facial", nombre: "Dermaplaning", precio: null,
    texto: "Retira el vello fino y las células muertas. La piel queda suave y luminosa." },
  { id: "peeling", categoria: "facial", nombre: "Peeling químico", precio: null,
    texto: "Ayuda a mejorar la textura y el tono. El protocolo se adapta a tu piel." },

  { id: "reductor", categoria: "corporal", nombre: "Reductor y modelador", precio: 27000, unidad: "por zona",
    texto: "Sesiones para trabajar y modelar la zona que elijas." },
  { id: "celulitis", categoria: "corporal", nombre: "Tratamiento para celulitis", precio: 27000, unidad: "por zona",
    texto: "Sesiones por zona para mejorar el aspecto de la piel." },
  { id: "yesoterapia", categoria: "corporal", nombre: "Yesoterapia", precio: 35000, unidad: "por zona",
    texto: "Tratamiento modelador y reductor. Se puede intercalar con el Reductor y modelador." },
  { id: "vendas", categoria: "corporal", nombre: "Vendas frías o calientes", precio: 29000, unidad: "por zona",
    texto: "Tratamiento reductor, modelador y circulatorio." },
  { id: "drenaje", categoria: "corporal", nombre: "Drenaje linfático", precio: 22000, unidad: "por zona",
    texto: "Maniobras suaves para ayudar a drenar líquidos." },
  { id: "piernas", categoria: "corporal", nombre: "Piernas cansadas", precio: 30000, unidad: "por sesión",
    texto: "Una sesión pensada para aliviar la sensación de pesadez." },
  { id: "peeling-corporal", categoria: "corporal", nombre: "Peeling corporal", precio: 35000, unidad: "por zona",
    texto: "Exfoliación química y mecánica, con sérums ricos en vitaminas y máscaras hidratantes." },
  { id: "acne", categoria: "corporal", nombre: "Acné corporal", precio: 32000, desde: true, unidad: "por sesión",
    texto: "Tratamiento para la piel de la espalda con tendencia al acné." },
  { id: "spa", categoria: "corporal", nombre: "Spa relajante, cuerpo completo", precio: 35000, unidad: "por sesión",
    texto: "Masajes relajantes con piedras calientes y aromaterapia." },
  { id: "spa-espalda", categoria: "corporal", nombre: "Spa relajante, solo espalda", precio: 27000, unidad: "por sesión",
    texto: "Masaje de espalda con piedras calientes y aromaterapia." },
  { id: "despigmentante", categoria: "corporal", nombre: "Despigmentante para axilas o ingle", precio: 20000, unidad: "por sesión",
    texto: "Para trabajar el tono de la piel en zonas delicadas." },

  { id: "depilacion", categoria: "depilacion", nombre: "Depilación definitiva", precio: null,
    texto: "Se trabaja por zona y por sesiones. Consultá las promos vigentes." },
  { id: "podologia", categoria: "pies", nombre: "Podología", precio: null,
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
    { nombre: "Reducir y modelar", ir: ["reductor", "yesoterapia"] },
    { nombre: "Tratar la celulitis", ir: ["celulitis", "reductor"] },
    { nombre: "Aliviar las piernas", ir: ["piernas", "drenaje"] },
    { nombre: "Tener la piel más suave", ir: ["peeling-corporal"] },
    { nombre: "Tratar el acné de la espalda", ir: ["acne"] },
    { nombre: "Relajarme", ir: ["spa", "spa-espalda"] },
  ] },
  { nombre: "Los pies", ir: ["podologia"] },
  { nombre: "Depilación", ir: ["depilacion"] },
];
