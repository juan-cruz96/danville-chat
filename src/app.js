const app = document.getElementById("app");

function renderizarInicio() {
  app.innerHTML = `
    <h1>¡Bienvenido a Danville Chat!</h1>
    <p>¡Ya sé qué vamos a hacer hoy!</p>
    <a href="/characters">Comenzar a chatear</a>
  `;
}

const personajes = [
  { id: "phineas", nombre: "Phineas Flynn", descripcion: "El inventor optimista.", inicial: "P" },
  { id: "ferb", nombre: "Ferb Fletcher", descripcion: "Pocas palabras, grandes ideas.", inicial: "F" },
  { id: "candace", nombre: "Candace Flynn", descripcion: "Siempre lista para atrapar a sus hermanos.", inicial: "C" },
  { id: "doofenshmirtz", nombre: "Dr. Doofenshmirtz", descripcion: "El genio del mal y sus inadores.", inicial: "D" }
];

let personajeSeleccionado = null;

function renderizarPersonajes() {
  app.innerHTML = `
    <h1>Elegí tu personaje</h1>
    <div class="characters-grid">
      ${personajes.map(personaje => `
        <article class="character-card" data-character="${personaje.id}">
          <div class="character-art" aria-hidden="true">${personaje.inicial}</div>
          <h2>${personaje.nombre}</h2>
          <p>${personaje.descripcion}</p>
          <a class="button" href="/chat" data-select-character="${personaje.id}">Chatear ↗</a>
        </article>
      `).join("")}
    </div>
  `;
}

function renderizarChat() {
  app.innerHTML = `
    <h1>${personajeSeleccionado ? `Chat con ${personajeSeleccionado.nombre}` : "Chat"}</h1>
    <a href="/characters">Elegir personaje</a>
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

  if (enlace.dataset.selectCharacter) {
    personajeSeleccionado = personajes.find(personaje => personaje.id === enlace.dataset.selectCharacter);
  }

  navegar(ruta);
});

window.addEventListener("popstate", renderizarRuta);
renderizarRuta();