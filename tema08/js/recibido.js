/* Tarea 8 · DWEC · Giulshen Hueso Cruz */
console.log("recibido.js cargado");


// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name

const parametros = new URLSearchParams(location.search);
console.log("Ha llegado:", location.search);
console.log("nombre =", parametros.get("nombre"));

document.querySelector("#consulta").textContent = location.search || "(nada)";
const cuerpo = document.querySelector("#datos");
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");
  const nombreCampo = document.createElement("th");
  nombreCampo.scope = "row";
  nombreCampo.textContent = campo;
  const valorCampo = document.createElement("td");
  valorCampo.textContent = valor;
  fila.append(nombreCampo, valorCampo);
  cuerpo.append(fila);
}

if (parametros.size === 0) {
  const aviso = document.querySelector("#avisoDatos");
  aviso.textContent = "No ha llegado ningún dato en la URL.";
  aviso.classList.remove("d-none");
}
