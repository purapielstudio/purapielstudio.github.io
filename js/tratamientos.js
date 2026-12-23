const CATEGORIAS = { facial: "Faciales", corporal: "Corporales", depilacion: "Depilación definitiva", pies: "Podología" };

// Aclaración que se lee debajo del título de cada grupo.
const NOTAS = {
  "Tratamientos especiales": "Precio por sesión, con descuento si pagás un paquete. Incluyen limpieza facial profunda y aparatología, salvo el de papada.",
  "Premium con microneedling": "Si tenés o tuviste queloides, avisanos antes de pedir el turno.",
  "Corporales": "Se cobran por sesión. Cuando dice “por zona”, las zonas son: abdomen y cintura, glúteos y muslos, o brazos y espalda. El peeling corporal es para todo el cuerpo, en un pago único.",
};

// Cada bloque { ... } es un tratamiento.
// grupo (opcional): título bajo el que aparece. Sin grupo, va con el nombre de su categoría.
// precio: número sin puntos (18000), o null para mostrar "Consultar".
// unidad (opcional): lo que se lee debajo del precio, por ejemplo "por zona".
// desde (opcional): true agrega "Desde" adelante del precio.
// combo (opcional): true si el texto dice qué zonas trae. Se suma al nombre en el formulario y en WhatsApp.
const TRATAMIENTOS = [
  { id: "limpieza-basica", categoria: "facial", grupo: "Limpiezas faciales", nombre: "Limpieza facial básica", precio: 23000,
    texto: "Para mantener la piel limpia y luminosa." },
  { id: "limpieza", categoria: "facial", grupo: "Limpiezas faciales", nombre: "Limpieza facial profunda", precio: 25000,
    texto: "Ayuda a sacar puntos negros e impurezas y a que la piel se sienta más suave." },
  { id: "dermaplaning", categoria: "facial", grupo: "Limpiezas faciales", nombre: "Limpieza profunda con dermaplaning", precio: 28000,
    texto: "Suma el dermaplaning, que retira el vello fino y las células muertas." },

  { id: "acne-facial", categoria: "facial", grupo: "Tratamientos especiales", nombre: "Tratamiento para acné", precio: 28000,
    texto: "Sesiones pensadas para la piel con tendencia al acné." },
  { id: "rosacea", categoria: "facial", grupo: "Tratamientos especiales", nombre: "Tratamiento para rosácea o piel sensible", precio: 28000,
    texto: "Un cuidado suave para la piel que se enrojece o se irrita con facilidad." },
  { id: "antiage", categoria: "facial", grupo: "Tratamientos especiales", nombre: "Tratamiento antiage", precio: 30000,
    texto: "Para trabajar la firmeza y el aspecto de las líneas de expresión." },
  { id: "papada", categoria: "facial", grupo: "Tratamientos especiales", nombre: "Reafirmación y reducción de papada", precio: 20000,
    texto: "Sesiones para trabajar la zona del doble mentón." },
  { id: "neat-cell", categoria: "facial", grupo: "Tratamientos especiales", nombre: "Neat Cell (láser azul)", precio: 28000,
    texto: "Sesión con láser azul. En la consulta vemos si es para tu piel." },

  { id: "hialuronico", categoria: "facial", grupo: "Premium con microneedling", nombre: "Shock de hialurónico y Hialulips", precio: 33000,
    texto: "Hidratación con ácido hialurónico para el rostro y los labios." },
  { id: "plasma", categoria: "facial", grupo: "Premium con microneedling", nombre: "Plasma infusion y plasma frío", precio: 30000,
    texto: "Combina las dos técnicas en una misma sesión." },
  { id: "exosomas", categoria: "facial", grupo: "Premium con microneedling", nombre: "Microneedling con exosomas y PDRN", precio: 35000,
    texto: "Microneedling combinado con exosomas y PDRN." },
  { id: "cicatrices", categoria: "facial", grupo: "Premium con microneedling", nombre: "Cicatrices de acné o de cortes", precio: 36000,
    texto: "Para trabajar el aspecto y la textura de las cicatrices. Si son queloides, se evalúa en la consulta." },

  { id: "peeling-verano", categoria: "facial", grupo: "Peelings", nombre: "Peeling de verano", precio: 30000,
    texto: "Para renovar e hidratar la piel." },
  { id: "peeling-algas", categoria: "facial", grupo: "Peelings", nombre: "Peeling con algas", precio: 28000,
    texto: "Exfoliación con algas para renovar la piel." },
  { id: "peeling-invierno", categoria: "facial", grupo: "Peelings", nombre: "Peeling de invierno", precio: 29000,
    texto: "Renovación de la piel para los meses de menos sol." },
  { id: "hollywood", categoria: "facial", grupo: "Peelings", nombre: "Hollywood Peel", precio: 32000,
    texto: "Para una piel más luminosa y pareja." },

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
  { id: "peeling-corporal", categoria: "corporal", nombre: "Peeling corporal", precio: 35000, unidad: "cuerpo completo",
    texto: "Exfoliación química y mecánica, con sérums ricos en vitaminas y máscaras hidratantes." },
  { id: "acne", categoria: "corporal", nombre: "Acné corporal", precio: 32000, desde: true, unidad: "por sesión",
    texto: "Tratamiento para la piel de la espalda con tendencia al acné." },
  { id: "spa", categoria: "corporal", nombre: "Spa relajante, cuerpo completo", precio: 38000, unidad: "por sesión",
    texto: "Masajes relajantes con piedras calientes y aromaterapia." },
  { id: "spa-espalda", categoria: "corporal", nombre: "Spa relajante, solo espalda", precio: 30000, unidad: "por sesión",
    texto: "Masaje de espalda con piedras calientes y aromaterapia." },
  { id: "despigmentante", categoria: "corporal", nombre: "Despigmentante para axilas o ingle", precio: 20000, unidad: "por sesión",
    texto: "Para trabajar el tono de la piel en zonas delicadas." },

  { id: "depi-mujer", categoria: "depilacion", grupo: "Depilación definitiva, mujeres", nombre: "Depilación cuerpo completo, mujer", precio: 29000,
    texto: "Todas las zonas en un mismo combo." },
  { id: "depi-verano", categoria: "depilacion", grupo: "Depilación definitiva, mujeres", nombre: "Combo verano", combo: true, precio: 23000,
    texto: "Piernas, cavado, tiro de cola y axilas." },
  { id: "depi-mini", categoria: "depilacion", grupo: "Depilación definitiva, mujeres", nombre: "Combo mini", combo: true, precio: 18000,
    texto: "Piernas, axilas y bozo." },
  { id: "depi-hombre", categoria: "depilacion", grupo: "Depilación definitiva, hombres", nombre: "Depilación cuerpo completo, hombre", precio: 30000,
    texto: "Todas las zonas en un mismo combo." },
  { id: "depi-upper", categoria: "depilacion", grupo: "Depilación definitiva, hombres", nombre: "Combo upper body", combo: true, precio: 26000,
    texto: "Pecho, abdomen, espalda y axilas." },
  { id: "depi-claves", categoria: "depilacion", grupo: "Depilación definitiva, hombres", nombre: "Combo zonas claves", combo: true, precio: 21000,
    texto: "Piernas, axilas y rostro." },
  { id: "depilacion", categoria: "depilacion", grupo: "Depilación definitiva, otras zonas", nombre: "Depilación por zona", precio: null,
    texto: "Si buscás una zona que no está en los combos, consultanos." },
  { id: "podologia", categoria: "pies", nombre: "Podología", precio: 23000,
    texto: "Limpieza y exfoliación profunda, callosidades y uñas encarnadas." },
];

// De octubre a marzo se recomienda el peeling de verano, y el resto del año el de invierno.
const PEELING = [9, 10, 11, 0, 1, 2].includes(new Date().getMonth()) ? "peeling-verano" : "peeling-invierno";

// Cuestionario: cada zona lleva a una segunda pregunta, o directo a un tratamiento.
// ir: [recomendado, otra opción]
const ZONAS = [
  { nombre: "La cara", pregunta: "¿Qué te gustaría para tu cara?", opciones: [
    { nombre: "Sacar puntos negros", ir: ["limpieza", "limpieza-basica"] },
    { nombre: "Sacar el vello fino", ir: ["dermaplaning"] },
    { nombre: "Tratar el acné", ir: ["acne-facial", "limpieza"] },
    { nombre: "Cuidar la piel sensible", ir: ["rosacea"] },
    { nombre: "Trabajar la firmeza", ir: ["antiage", "hialuronico"] },
    { nombre: "Mejorar cicatrices", ir: ["cicatrices"] },
    { nombre: "Renovar la piel", ir: [PEELING, "hollywood"] },
    { nombre: "Trabajar la papada", ir: ["papada"] },
    { nombre: "No sé, quiero cuidarla", ir: ["limpieza", "limpieza-basica"] },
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
  { nombre: "Depilación", pregunta: "¿Qué te gustaría depilar?", opciones: [
    { nombre: "Cuerpo completo, mujer", ir: ["depi-mujer", "depi-verano"] },
    { nombre: "Cuerpo completo, hombre", ir: ["depi-hombre", "depi-upper"] },
    { nombre: "Piernas, cavado, tiro de cola y axilas", ir: ["depi-verano", "depi-mini"] },
    { nombre: "Piernas, axilas y bozo", ir: ["depi-mini", "depi-verano"] },
    { nombre: "Pecho, abdomen, espalda y axilas", ir: ["depi-upper", "depi-hombre"] },
    { nombre: "Piernas, axilas y rostro", ir: ["depi-claves", "depi-hombre"] },
    { nombre: "Otra zona", ir: ["depilacion"] },
  ] },
];
