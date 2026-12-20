const titulo = document.getElementById("titulo");
const formulario = document.getElementById("formulario-grupo");
const nombreInput = document.getElementById("nombre-grupo");
const estiloSelect = document.getElementById("estilo-grupo");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const listaGrupos = document.getElementById("lista-grupos");
const btnResaltar = document.getElementById("btn-resaltar");
const btnLimpiar = document.getElementById("btn-limpiar");

function anadirGrupo(nombre, estilo) {
  const li = document.createElement("li");
  li.textContent = nombre + " (" + estilo + ")";
  listaGrupos.appendChild(li);
  contador.textContent = "Total de grupos: " + listaGrupos.children.length;
}

// Grupos iniciales
anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Rock");
anadirGrupo("Esne Beltza", "Folk");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();
  const nombre = nombreInput.value.trim();

  if (nombre === "") {
    mensaje.textContent = "Debes escribir un nombre de grupo";
    mensaje.style.color = "red";
    return;
  }

  anadirGrupo(nombre, estiloSelect.value);
  nombreInput.value = "";
  mensaje.textContent = "Grupo añadido correctamente";
  mensaje.style.color = "green";
});

btnResaltar.addEventListener("click", function () {
  titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

btnLimpiar.addEventListener("click", function () {
  listaGrupos.textContent = "";
  contador.textContent = "Total de grupos: 0";
  mensaje.textContent = "";
});
