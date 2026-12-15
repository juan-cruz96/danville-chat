export function validarMensaje(mensaje) {
  return typeof mensaje === "string" && mensaje.trim().length > 0;
}

export function formatearMensajes(mensajes) {
  return mensajes.map(mensaje => ({
    role: mensaje.role,
    parts: [
      { text: mensaje.content }
    ]
  }));
}

export function extraerRespuesta(data) {
  return data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || "")
    .join("")
    .trim();
}