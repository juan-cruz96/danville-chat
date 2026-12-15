import { describe, it, expect } from "vitest";

import {
  validarMensaje,
  formatearMensajes,
  extraerRespuesta
} from "../src/utils.js";

describe("validarMensaje", () => {
  it("debe aceptar un mensaje válido", () => {
    expect(validarMensaje("Hola Phineas")).toBe(true);
  });

  it("debe rechazar un mensaje vacío", () => {
    expect(validarMensaje("")).toBe(false);
  });

  it("debe rechazar un mensaje con solo espacios", () => {
    expect(validarMensaje("   ")).toBe(false);
  });
});

describe("formatearMensajes", () => {
  it("debe transformar los mensajes al formato de Gemini", () => {
    const mensajes = [
      { role: "user", content: "Hola" }
    ];

    expect(formatearMensajes(mensajes)).toEqual([
      {
        role: "user",
        parts: [{ text: "Hola" }]
      }
    ]);
  });

  it("debe devolver un array vacío si no hay mensajes", () => {
    expect(formatearMensajes([])).toEqual([]);
  });
});

describe("extraerRespuesta", () => {
  it("debe extraer el texto de la respuesta de Gemini", () => {
    const data = {
      candidates: [
        {
          content: {
            parts: [{ text: "Hola, soy Phineas" }]
          }
        }
      ]
    };

    expect(extraerRespuesta(data)).toBe("Hola, soy Phineas");
  });

  it("debe devolver undefined si no hay respuesta", () => {
    expect(extraerRespuesta({})).toBeUndefined();
  });
});