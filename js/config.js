// Datos del local. Es lo primero que hay que completar.
const LOCAL = {
  nombre: "Pura Piel Studio",
  bajada: "Estética facial y corporal en Temperley. Respondé unas preguntas y pedí tu turno.",

  // Con código de país y sin signos. Argentina: 549 + área + número.
  // Si queda vacío, WhatsApp pregunta a qué contacto enviar el mensaje.
  whatsapp: "5491123967884",
  instagram: "purapielstudio",

  // direccion es lo que se lee en la página. mapa es lo que se busca en Google Maps.
  // Si no se quiere publicar la dirección exacta, dejar solo la zona.
  direccion: "Pío Collivadino 299, esquina Anchoris, Temperley",
  // Van coordenadas porque buscando "Pío Collivadino" Google lleva al museo de Banfield.
  mapa: "-34.7562478,-58.3661944",

  // Por ejemplo: [["Lunes a viernes", "10 a 19 h"], ["Sábados", "10 a 14 h"]]
  // Vacío = se muestra "Atención con turno previo".
  horarios: [["Lunes a viernes", "9 a 20 h"], ["Sábados", "9 a 16 h"]],

  momentos: ["Mañana", "Tarde", "Me da igual"],

  // Muestra el aviso "Página de muestra". Está en false porque ya están todos los datos.
  demo: false,
};
