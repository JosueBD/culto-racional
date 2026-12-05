"use client";
// WebMCP: herramientas que un agente de IA en el navegador puede usar (navigator.modelContext).
// Solo navegación y lectura; nada de cuentas ni contraseñas. Si el navegador no lo admite, no hace nada.
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const PAGINAS = {
  inicio: { ruta: "/", desc: "Portada y guía de inicio" },
  introduccion: { ruta: "/introduccion/", desc: "Qué es el culto racional (Romanos 12:1)" },
  puertas: { ruta: "/puertas/", desc: "Acción de gracias" },
  atrios: { ruta: "/atrios/", desc: "Alabanza" },
  "lugar-santo": { ruta: "/lugar-santo/", desc: "Bendición" },
  "lugar-santisimo": { ruta: "/lugar-santisimo/", desc: "Adoración" },
  final: { ruta: "/final/", desc: "Cierre del recorrido" },
  "quienes-somos": { ruta: "/quienes-somos/", desc: "Quiénes somos" },
  contacto: { ruta: "/contacto/", desc: "Contacto" },
  terminos: { ruta: "/terminos/", desc: "Términos de uso" },
  "politica-de-privacidad": { ruta: "/politica-de-privacidad/", desc: "Política de Privacidad" },
};

const texto = (t) => ({ content: [{ type: "text", text: t }] });

export default function HerramientasAgentes() {
  const router = useRouter();

  useEffect(() => {
    const mc = typeof navigator !== "undefined" ? navigator.modelContext : undefined;
    if (!mc) return;

    const herramientas = [
      {
        name: "listar_paginas",
        description: "Lista las páginas de Culto Racional con su ruta y de qué trata cada una. Las etapas del recorrido se desbloquean en orden.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        execute: async () =>
          texto(Object.entries(PAGINAS).map(([k, v]) => `${k}: ${v.ruta} — ${v.desc}`).join("\n")),
      },
      {
        name: "ir_a_pagina",
        description: "Abre una página de Culto Racional. Si una etapa aún está bloqueada, la app lo indicará.",
        inputSchema: {
          type: "object",
          properties: { pagina: { type: "string", enum: Object.keys(PAGINAS), description: "Clave de la página" } },
          required: ["pagina"],
        },
        execute: async ({ pagina }) => {
          const p = PAGINAS[pagina];
          if (!p) return texto(`Página desconocida: ${pagina}`);
          router.push(p.ruta);
          return texto(`Abriendo ${p.desc} (${p.ruta}).`);
        },
      },
    ];

    const control = new AbortController();
    try {
      if (typeof mc.registerTool === "function") {
        herramientas.forEach((h) => mc.registerTool(h, { signal: control.signal }));
      } else if (typeof mc.provideContext === "function") {
        mc.provideContext({ tools: herramientas });
      }
    } catch (e) {
      console.warn("WebMCP no disponible:", e);
    }

    return () => {
      control.abort();
      try {
        if (typeof mc.unregisterTool === "function") herramientas.forEach((h) => mc.unregisterTool(h.name));
        else if (typeof mc.clearContext === "function") mc.clearContext();
      } catch {
        /* el navegador ya las quitó */
      }
    };
  }, [router]);

  return null;
}
