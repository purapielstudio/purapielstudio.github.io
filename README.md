# Pura Piel Studio

Página de turnos para celular: un cuestionario recomienda el tratamiento y el pedido de turno sale escrito por WhatsApp. Es HTML, CSS y JavaScript, sin instalación.

## Qué se edita

| Qué | Dónde |
| --- | --- |
| WhatsApp, Instagram, dirección, mapa y horarios | `js/config.js` |
| Tratamientos y precios | `TRATAMIENTOS` en `js/tratamientos.js` |
| Preguntas y qué recomienda cada respuesta | `ZONAS` en `js/tratamientos.js` |
| Colores | primeras líneas de `css/estilos.css` |

## Antes de publicar la página real

1. Completar `whatsapp`, `direccion`, `mapa` y `horarios` en `js/config.js`.
2. Revisar los tratamientos, sus textos y los precios.
3. Poner `demo: false` para sacar el aviso de página de muestra.

La página no guarda datos ni confirma turnos: se confirman por WhatsApp.
