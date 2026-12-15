import { validarMensaje } from "./utils.js";

const conversaciones = {};

export function obtenerHistorial(personajeId) {
  if (!conversaciones[personajeId]) {
    conversaciones[personajeId] = [];
  }

  return conversaciones[personajeId];
}

export function agregarMensaje(personajeId, role, content) {
  const historial = obtenerHistorial(personajeId);

  historial.push({
    role,
    content,
  });
}

export function renderizarMensajes(personajeId) {
  const contenedor = document.getElementById("chat-messages");
  const historial = obtenerHistorial(personajeId);

  contenedor.innerHTML = "";

  historial.forEach((mensaje) => {
    const elemento = document.createElement("div");

    elemento.classList.add("message");

    if (mensaje.role === "user") {
      elemento.classList.add("message--user");
    } else {
      elemento.classList.add("message--character");
    }

    elemento.textContent = mensaje.content;

    contenedor.appendChild(elemento);
  });

  contenedor.scrollTop = contenedor.scrollHeight;
}

function mostrarIndicadorEscritura() {
  const contenedor = document.getElementById("chat-messages");

  const indicador = document.createElement("div");

  indicador.id = "typing-indicator";
  indicador.classList.add("typing");
  indicador.setAttribute("role", "status");
  indicador.setAttribute("aria-label", "Escribiendo");

  indicador.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
  `;

  contenedor.appendChild(indicador);
  contenedor.scrollTop = contenedor.scrollHeight;
}

function ocultarIndicadorEscritura() {
  const indicador = document.getElementById("typing-indicator");

  indicador?.remove();
}

export function inicializarChat(personajeId) {
  const formulario = document.getElementById("chat-form");
  const input = document.getElementById("message-input");
  const boton = formulario.querySelector("button");
  const errorContainer = document.getElementById("chat-error");

  renderizarMensajes(personajeId);

  formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const mensaje = input.value.trim();

    if (!validarMensaje(mensaje) || boton.disabled) return;

    errorContainer.hidden = true;
    errorContainer.textContent = "";

    agregarMensaje(personajeId, "user", mensaje);
    renderizarMensajes(personajeId);

    input.value = "";
    boton.disabled = true;
    input.disabled = true;
    boton.textContent = "Escribiendo...";

    mostrarIndicadorEscritura();

    try {
      const historial = obtenerHistorial(personajeId);

      const respuesta = await solicitarRespuesta(personajeId, historial);

      agregarMensaje(personajeId, "model", respuesta);

      if (formulario.isConnected) {
        renderizarMensajes(personajeId);
      }
    } catch (error) {
      if (formulario.isConnected) {
        errorContainer.textContent =
          error instanceof TypeError
            ? "No pudimos conectarnos. Intentá nuevamente."
            : error.message;

        errorContainer.hidden = false;
      }
    } finally {
      if (formulario.isConnected) {
        ocultarIndicadorEscritura();

        boton.disabled = false;
        input.disabled = false;
        boton.textContent = "Enviar";
        input.focus();
      }
    }
  });
}

export async function solicitarRespuesta(personajeId, mensajes) {
  const respuesta = await fetch("/api/functions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personajeId,
      mensajes,
    }),
  });

  const data = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(data.error || "Error al obtener respuesta");
  }

  return data.respuesta;
}
