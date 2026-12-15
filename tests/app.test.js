import { describe, it, expect, vi, afterEach } from "vitest";
import { solicitarRespuesta } from "../src/chat.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("solicitarRespuesta", () => {
  it("debe devolver la respuesta del personaje", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        respuesta: "Hola, soy Phineas"
      })
    }));

    const respuesta = await solicitarRespuesta("phineas", [
      { role: "user", content: "Hola" }
    ]);

    expect(respuesta).toBe("Hola, soy Phineas");
  });

  it("debe lanzar un error si falla la petición", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Error de conexión"
      })
    }));

    await expect(
      solicitarRespuesta("phineas", [
        { role: "user", content: "Hola" }
      ])
    ).rejects.toThrow("Error de conexión");
  });
});