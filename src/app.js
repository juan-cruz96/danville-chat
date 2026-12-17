import { inicializarChat } from "./chat.js";

const imagenHero = new URL("./assets/hero.png", import.meta.url).href;
const imagenAbout = new URL("./assets/about.png", import.meta.url).href;

const app = document.getElementById("app");

function renderizarInicio() {
  app.innerHTML = `
    <section class="hero">

      <div class="hero-content">

        <span class="hero-symbol" aria-hidden="true">
          ✳
        </span>

        <h1>¡Bienvenido a Danville Chat!</h1>

        <h2>¡Ya sé qué vamos a hacer hoy!</h2>

        <p>
          Explorá el universo de Phineas y Ferb y conversá
          con tus personajes favoritos mediante inteligencia artificial.
        </p>

        <a class="button" href="/characters">
          Comenzar a chatear
        </a>

      </div>

      <div class="hero-image">
        <img
          src="${imagenHero}"
          alt="Phineas y Ferb"
        />
      </div>

    </section>
  `;
}

const personajes = [
  {
    id: "phineas",
    nombre: "Phineas Flynn",
    descripcion: "El inventor optimista.",
    inicial: "P",
    imagen: new URL("./assets/phineas.jpeg", import.meta.url).href
  },
  {
    id: "ferb",
    nombre: "Ferb Fletcher",
    descripcion: "Pocas palabras, grandes ideas.",
    inicial: "F",
    imagen: new URL("./assets/ferb.jpeg", import.meta.url).href
  },
  {
    id: "candace",
    nombre: "Candace Flynn",
    descripcion: "Siempre lista para atrapar a sus hermanos.",
    inicial: "C",
    imagen: new URL("./assets/candace.jpeg", import.meta.url).href
  },
  {
    id: "doofenshmirtz",
    nombre: "Dr. Doofenshmirtz",
    descripcion: "El genio del mal y sus inadores.",
    inicial: "D",
    imagen: new URL("./assets/dr.jpeg", import.meta.url).href
  }
];

let personajeSeleccionado = null;

function renderizarPersonajes() {
  app.innerHTML = `
    <h1>Elegí tu personaje</h1>

    <div class="characters-grid">
      ${personajes.map(personaje => `
        <article class="character-card" data-character="${personaje.id}">
          <div class="character-art">
  <img
    src="${personaje.imagen}"
    alt="${personaje.nombre}"
  />
</div>

          <h2>${personaje.nombre}</h2>
          <p>${personaje.descripcion}</p>

          <a class="button" href="/chat" data-select-character="${personaje.id}">
            Chatear ↗
          </a>
        </article>
      `).join("")}
    </div>
  `;
}

function renderizarChat() {
  if (!personajeSeleccionado) {
    app.innerHTML = `
      <h1>Elegí un personaje</h1>
      <p>Seleccioná un personaje para comenzar.</p>
      <a class="button" href="/characters">
        Ver personajes
      </a>
    `;
    return;
  }

  app.innerHTML = `
    <div class="chat-container">
  <section class="chat">

      <header class="chat-header">
        <img
  class="avatar"
  src="${personajeSeleccionado.imagen}"
  alt="${personajeSeleccionado.nombre}"
/>

        <div>
          <h2>${personajeSeleccionado.nombre}</h2>
          <p>${personajeSeleccionado.descripcion}</p>
        </div>
      </header>

      <div
        class="chat-messages"
        id="chat-messages"
        role="log"
        aria-live="polite">
      </div>

      <p
        class="chat-error"
        id="chat-error"
        role="alert"
        hidden>
      </p>

      <form class="chat-form" id="chat-form">
        <input
          type="text"
          id="message-input"
          placeholder="Escribí un mensaje..."
          aria-label="Mensaje"
          autocomplete="off"
          required
        />

        <button type="submit" class="send-button">
          Enviar
        </button>
      </form>

      </section>

  <a class="button change-character" href="/characters">
  Cambiar personaje
</a>
</div>
  `;

  inicializarChat(personajeSeleccionado.id);
}

function renderizarAcercaDe() {
  app.innerHTML = `
    <section class="about">

      <h1>Acerca de Danville Chat</h1>

      <div class="about-grid">

        <div class="about-content">

          <h2>Sobre Danville Chat</h2>

          <p>
            Danville Chat es una aplicación web interactiva
            inspirada en el universo de Phineas y Ferb.
          </p>

          <h2>Los personajes</h2>

          <p>
            Conversá con Phineas, Ferb, Candace y el
            Dr. Doofenshmirtz. Cada personaje cuenta con
            una personalidad única.
          </p>

          <h2>Sobre el proyecto</h2>

          <p>
            Aplicación desarrollada como proyecto académico
            del Módulo 3 de Henry.
          </p>

          <p>
            Proyecto educativo no oficial, sin afiliación
            con Disney. Las conversaciones son simulaciones
            generadas mediante inteligencia artificial.
          </p>

        </div>

        <div class="about-content">

          <h2>Tecnologías utilizadas</h2>

          <ul>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>JavaScript</li>
            <li>History API</li>
            <li>Fetch API</li>
            <li>Google Gemini AI</li>
            <li>Vercel Serverless Functions</li>
          </ul>

        </div>

      </div>

      <div class="about-image">
  <img src="${imagenAbout}" alt="Personajes de Phineas y Ferb">
</div>

    </section>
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

  if (ruta === "/chat") {
    const personajeId = window.history.state?.personajeId;

    personajeSeleccionado = personajes.find(
      personaje => personaje.id === personajeId
    ) ?? null;
  }

  const footer = document.querySelector("footer");

  footer.style.display =
    ruta === "/characters" || ruta === "/chat" ? "none" : "";

  vista();
}

function navegar(ruta) {
  const estado = {
    personajeId: personajeSeleccionado?.id ?? null
  };

  window.history.pushState(estado, "", ruta);
  renderizarRuta();
}

document.addEventListener("click", (event) => {
  const enlace = event.target.closest("a");

  if (!enlace) return;

  const ruta = enlace.getAttribute("href");

  if (!Object.hasOwn(rutas, ruta)) return;

  event.preventDefault();

  if (enlace.dataset.selectCharacter) {
    personajeSeleccionado = personajes.find(
      personaje => personaje.id === enlace.dataset.selectCharacter
    );
  }

  navegar(ruta);
});

window.addEventListener("popstate", renderizarRuta);

renderizarRuta();


const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");

function cerrarMenu() {
  navMenu.classList.remove("open");
  menuToggle.textContent = "☰";
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const abierto = navMenu.classList.toggle("open");

  menuToggle.textContent = abierto ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(abierto));
});

navMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    cerrarMenu();
  }
});

window.addEventListener("popstate", cerrarMenu);