{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const buscar = (id) => TRATAMIENTOS.find((t) => t.id === id);
  // En los combos suma lo que traen: "Combo mini (piernas, axilas y bozo)".
  const completo = (t) => t.combo ? `${t.nombre} (${t.texto[0].toLowerCase()}${t.texto.slice(1).replace(/\.$/, "")})` : t.nombre;
  // [[título, tratamientos], ...] en el orden de la lista.
  const grupos = (lista) => {
    const g = new Map();
    for (const t of lista) {
      const titulo = t.grupo || CATEGORIAS[t.categoria];
      g.set(titulo, [...(g.get(titulo) || []), t]);
    }
    return [...g];
  };
  const precio = (t) => t.precio === null ? "Consultar"
    : (t.desde ? "Desde " : "") + "$" + Number(t.precio).toLocaleString("es-AR") + (t.unidad ? ` <small>${esc(t.unidad)}</small>` : "");
  const whatsapp = (texto) =>
    window.open(`https://wa.me/${LOCAL.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");

  /* ---------- Datos del local ---------- */

  $$("[data-local]").forEach((el) => { el.textContent = LOCAL[el.dataset.local] || ""; });
  $("#aviso-demo").hidden = !LOCAL.demo;
  $("#horarios").innerHTML = LOCAL.horarios.length
    ? LOCAL.horarios.map(([dia, hora]) => `<li><span>${esc(dia)}</span><strong>${esc(hora)}</strong></li>`).join("")
    : "<li>Atención con turno previo</li>";
  const lugar = encodeURIComponent(LOCAL.mapa);
  $("#mapa").src = `https://www.google.com/maps?q=${lugar}&z=15&hl=es&output=embed`;
  $("#llegar").href = `https://www.google.com/maps/dir/?api=1&destination=${lugar}`;
  $("#instagram").hidden = !LOCAL.instagram;
  $("#instagram").href = `https://ig.me/m/${LOCAL.instagram}`;

  /* ---------- Cuestionario ---------- */

  let zona = null;
  let resultado = null;

  const mostrarQuiz = (enfocar) => {
    const paso = resultado ? 3 : zona ? 2 : 1;
    const avance = `<div class="avance">${[1, 2, 3].map((n) => `<i class="${n <= paso ? "hecho" : ""}"></i>`).join("")}</div>`;
    if (resultado) {
      const [t, otra] = resultado.map(buscar);
      $("#quiz").innerHTML = `${avance}<h3 tabindex="-1">Te recomendamos</h3>
        <div class="sugerido"><strong>${esc(t.nombre)}</strong><p>${esc(t.texto)}</p>${t.precio === null ? "" : `<p class="precio">${precio(t)}</p>`}</div>
        <button type="button" class="boton ancho" data-turno="${t.id}">Pedir turno</button>
        ${otra ? `<p class="otra">También te puede servir: <button type="button" data-turno="${otra.id}">${esc(completo(otra))}</button>${otra.precio === null ? "" : ` <span class="precio">${precio(otra)}</span>`}</p>` : ""}
        <button type="button" class="texto-boton" data-reiniciar>Empezar de nuevo</button>`;
    } else {
      const opciones = zona ? zona.opciones : ZONAS;
      $("#quiz").innerHTML = `${avance}<h3 tabindex="-1">${esc(zona ? zona.pregunta : "¿Qué querés cuidar?")}</h3>
        <div class="respuestas">${opciones.map((o, i) => `<button type="button" data-opcion="${i}">${esc(o.nombre)}</button>`).join("")}</div>
        ${zona ? '<button type="button" class="texto-boton" data-reiniciar>Volver</button>' : ""}`;
    }
    if (!enfocar) return;
    $("#quiz h3").focus({ preventScroll: true });
    if ($("#quiz").getBoundingClientRect().top < 0) $("#quiz").scrollIntoView();
  };

  const responder = (i) => {
    const o = (zona ? zona.opciones : ZONAS)[i];
    if (o.ir) resultado = o.ir; else zona = o;
    mostrarQuiz(true);
  };

  /* ---------- Tratamientos ---------- */

  let categoria = "";
  $("#categorias").innerHTML = [["", "Todos"], ...Object.entries(CATEGORIAS)]
    .map(([v, n]) => `<button type="button" data-categoria="${v}">${esc(n)}</button>`).join("");

  const mostrarLista = () => {
    $$("[data-categoria]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.categoria === categoria));
    const visibles = TRATAMIENTOS.filter((t) => !categoria || t.categoria === categoria);
    $("#lista").innerHTML = grupos(visibles).map(([titulo, items]) => `<section class="grupo"><h3>${esc(titulo)}</h3>
      ${NOTAS[titulo] ? `<p class="aviso">${esc(NOTAS[titulo])}</p>` : ""}
      <div class="lista">${items.map((t) => `<article class="item"><h4>${esc(t.nombre)}</h4><span class="precio">${precio(t)}</span>
       <p>${esc(t.texto)}</p>
       <button type="button" data-turno="${t.id}" aria-label="Pedir turno para ${esc(t.nombre)}">Pedir turno</button></article>`).join("")}</div></section>`).join("");
  };

  /* ---------- Pedir turno ---------- */

  const NO_SE = "No sé, quiero que me asesoren";
  const radios = (nombre, valores) => valores.map((v, i) =>
    `<label><input type="radio" name="${nombre}" value="${esc(v)}"${i ? "" : " checked"}><span>${esc(v)}</span></label>`).join("");
  $("#tratamiento").innerHTML = `<option value="">${NO_SE}</option>` +
    grupos(TRATAMIENTOS).map(([titulo, items]) => `<optgroup label="${esc(titulo)}">${
      items.map((t) => `<option value="${t.id}">${esc(completo(t))}</option>`).join("")}</optgroup>`).join("");
  $("#momentos").innerHTML = radios("momento", LOCAL.momentos);
  $("#primera").innerHTML = radios("primera", ["Sí", "No"]);

  const hoy = () => {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  };

  let regalo = false;
  const abrirTurno = (id, esRegalo) => {
    regalo = esRegalo;
    $("#turno-titulo").textContent = regalo ? "Regalar un turno" : "Pedir turno";
    $("#tratamiento").value = id;
    $("#dia").min = hoy();
    // Al regalar, el día y la primera vez los define quien recibe el regalo.
    for (const s of ["#dia", "[for=dia]", "#error-dia"]) $(s).hidden = regalo;
    $$("#turno fieldset").forEach((f) => { f.hidden = regalo; });
    $("#turno").showModal();
    $("#turno").scrollTop = 0;
  };

  const marcar = (campo, mensaje) => {
    campo.setAttribute("aria-invalid", !!mensaje);
    $("#error-" + campo.id).textContent = mensaje;
    return !mensaje;
  };

  $("#turno-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("#nombre").value.trim();
    const dia = regalo ? "" : $("#dia").value;
    const nombreOk = marcar($("#nombre"), nombre ? "" : "Escribí tu nombre para el turno.");
    const diaOk = marcar($("#dia"), dia && dia < hoy() ? "Elegí un día a partir de hoy." : "");
    if (!nombreOk) return $("#nombre").focus();
    if (!diaOk) return $("#dia").focus();

    const t = buscar($("#tratamiento").value);
    const lineas = [`Tratamiento: ${t ? completo(t) : NO_SE}`, `Nombre: ${nombre}`];
    if (!regalo) {
      if (dia) {
        const [a, m, d] = dia.split("-").map(Number);
        lineas.push("Día: " + new Date(a, m - 1, d).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }));
      }
      lineas.push(`Momento: ${$("[name=momento]:checked").value}`, `Primera vez: ${$("[name=primera]:checked").value}`);
    }
    whatsapp([`Hola! Quiero ${regalo ? "regalar" : "pedir"} un turno en ${LOCAL.nombre}:`, "", ...lineas].join("\n"));
  });

  /* ---------- Clics ---------- */

  document.addEventListener("click", (e) => {
    if (e.target.matches("dialog")) return e.target.close(); // toque fuera de la hoja
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if ("opcion" in d) responder(Number(d.opcion));
    else if ("reiniciar" in d) { zona = resultado = null; mostrarQuiz(true); }
    else if ("turno" in d) abrirTurno(d.turno, false);
    else if ("regalo" in d) abrirTurno("", true);
    else if ("categoria" in d) { categoria = d.categoria; mostrarLista(); }
    else if ("cerrar" in d) b.closest("dialog").close();
  });

  // El botón fijo del celular aparece recién cuando se deja atrás la portada.
  const vigia = new IntersectionObserver(([x]) => $(".fijo").classList.toggle("oculto", x.isIntersecting));
  vigia.observe($(".portada"));

  mostrarQuiz(false);
  mostrarLista();
}
