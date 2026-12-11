/* Tarea 8 · DWEC · Giulshen Hueso Cruz */
console.log("app.js cargado");

const form = document.querySelector("#inscripcion");

// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">

function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");      // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");
}

function quitarError(campo) {
  const grupo = campo.type === "radio"
    ? form.querySelectorAll(`[name="${campo.name}"]`)
    : [campo];
  grupo.forEach((elemento) => elemento.classList.remove("is-invalid"));
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");        // visible también en los radio
}

// Ejercicio 4 · El mensaje de cada error

const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige uno de los talleres.",
  condiciones: "Tienes que aceptar las condiciones para inscribirte."
};

function mensajeDe(campo) {
  if (campo.validity.valueMissing) return OBLIGATORIOS[campo.name || campo.id];
  if (campo.validity.typeMismatch) return "Escribe una dirección de correo válida.";
  if (campo.validity.tooShort) return `Escribe al menos ${campo.minLength} caracteres.`;
  if (campo.validity.patternMismatch || campo.validity.rangeUnderflow || campo.validity.rangeOverflow) return campo.title;
  if (campo.validity.customError) return campo.validationMessage;
  return "Revisa este campo.";
}

function comprobarCorreos() {
  const email = form.querySelector("#email");
  const email2 = form.querySelector("#email2");

  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primeroQueFalla = null;
  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primeroQueFalla === null) primeroQueFalla = campo;
    }
  });
  if (primeroQueFalla !== null) {
    primeroQueFalla.focus();
    return;
  }
  e.target.submit();
});

//Ejercicio 5 · Eventos de los campos

const comentarios = form.querySelector("#comentarios");
comentarios.addEventListener("input", (e) => {
  document.querySelector("#contador").textContent = e.target.value.length;
});


const nivel = form.querySelector("#nivel");
nivel.addEventListener("input", (e) => {
  document.querySelector("#valorNivel").textContent = e.target.value;
});

const email = form.querySelector("#email");

const email2 = form.querySelector("#email2");

const actualizarCorreos = () => {

  comprobarCorreos();
  if (email2.value !== "" && email2.classList.contains("is-invalid")) {
    if (email2.checkValidity()) quitarError(email2);
    else mostrarError(email2, mensajeDe(email2));
  }
};

email.addEventListener("input", actualizarCorreos);
email2.addEventListener("input", actualizarCorreos);

form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", (e) => {
    if (e.target.checkValidity()) quitarError(e.target);
  });
  campo.addEventListener("change", (e) => {
    if (e.target.checkValidity()) quitarError(e.target);
  });
});

form.addEventListener("reset", () => {
  email2.setCustomValidity("");
  form.querySelectorAll("input, select, textarea").forEach((campo) => quitarError(campo));
  document.querySelector("#contador").textContent = "0";
  document.querySelector("#valorNivel").textContent = "5";
  document.querySelector("#resumen").replaceChildren();
});

document.querySelector("#verResumen").addEventListener("click", () => {

  const datos = new FormData(form);  // Ejercicio 6 · Resumen con FormData

  const lista = document.querySelector("#resumen");

  lista.replaceChildren();
  let cantidad = 0;
  for (const [campo, valor] of datos) {

    const elemento = document.createElement("li");
    elemento.className = "list-group-item d-flex justify-content-between gap-3";

    const nombreCampo = document.createElement("strong");
    nombreCampo.textContent = campo;

    const valorCampo = document.createElement("span");
    valorCampo.className = "text-end text-break";
    valorCampo.textContent = valor === "" ? "(vacío)" : valor;
    elemento.append(nombreCampo, valorCampo);
    lista.append(elemento);
    cantidad += 1;
  }
  document.querySelector("#avisoResumen").textContent = `${cantidad} datos. «Repite el correo» no sale porque no tiene name, y las condiciones solo salen si están marcadas.`;
});
