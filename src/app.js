const app = document.getElementById("app");

function renderizarInicio() {
  app.innerHTML = `
    <h1>¡Bienvenido a Danville Chat!</h1>
    <p>¡Ya sé qué vamos a hacer hoy!</p>
    <a href="/characters">Comenzar a chatear</a>
  `;
}

function renderizarPersonajes() {
  app.innerHTML = `
    <h1>Elegí tu personaje</h1>
  `;
}

function renderizarChat() {
  app.innerHTML = `
    <h1>Chat</h1>
  `;
}

function renderizarAcercaDe() {
  app.innerHTML = `
    <h1>Acerca de Danville Chat</h1>
  `;
}




const rutas = {
  "/": renderizarInicio,
  "/home": renderizarInicio,
  "/characters": renderizarPersonajes,
  "/chat": renderizarChat,
  "/about": renderizarAcercaDe
};

function renderizarRuta() {
  const ruta = window.location.pathname;
  const vista = rutas[ruta] || renderizarInicio;

  vista();
}

function navegar(ruta) {
  window.history.pushState(null, "", ruta);
  renderizarRuta();
}

document.addEventListener("click", (event) => {
  const enlace = event.target.closest("a");

  if (!enlace) return;

  const ruta = enlace.getAttribute("href");

  if (!Object.hasOwn(rutas, ruta)) return;

  event.preventDefault();

  navegar(ruta);
});

window.addEventListener("popstate", renderizarRuta);
renderizarRuta();