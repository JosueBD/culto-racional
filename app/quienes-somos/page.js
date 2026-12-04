import { metadataDe } from "../seo";

export const metadata = metadataDe({
  title: "Quiénes somos | Culto Racional",
  description: "Quién está detrás de Culto Racional y qué ofrece: un recorrido gratuito por el Tabernáculo de David sobre acción de gracias, alabanza, bendición y adoración.",
  ruta: "/quienes-somos/",
  imagen: "portada",
});

const dorado = { color: "#d4af37" };
const parrafo = { marginTop: "8px", lineHeight: 1.6 };

export default function QuienesSomos() {
  return (
    <main style={{ minHeight: "100vh", background: "#0c0a06", color: "rgba(255,255,255,0.85)", padding: "64px 24px 140px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <h1 style={{ ...dorado, fontSize: "2rem" }}>Quiénes somos</h1>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Qué es Culto Racional</h2>
          <p style={parrafo}>
            Culto Racional es una aplicación web gratuita para reflexionar sobre el culto racional
            de Romanos 12:1. Propone un recorrido progresivo por el Tabernáculo de David
            reedificado: Introducción, Puertas, Atrios, Lugar Santo, Lugar Santísimo y Final.
          </p>
          <p style={parrafo}>
            Cada etapa enseña un paso del acercamiento a Dios: acción de gracias, alabanza,
            bendición y adoración.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Para quién es</h2>
          <p style={parrafo}>
            Para cualquier persona que quiera aprender a acercarse a Dios con orden y
            entendimiento. Se puede usar como invitado o con una cuenta para guardar el progreso
            entre dispositivos.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Quién está detrás</h2>
          <p style={parrafo}>
            Culto Racional es una aplicación de Josué Borges Diaz, dentro de{" "}
            <a href="https://store-esbdgg.com/pages/esbdgg-ecosistema" style={{ ...dorado, textDecoration: "underline" }}>ESBDGG Ecosistema</a>.
          </p>
        </section>

        <p style={{ marginTop: "32px" }}>
          <a href="/contacto/" style={{ ...dorado, textDecoration: "underline" }}>Contacto</a>
          {" · "}
          <a href="/politica-de-privacidad/" style={{ ...dorado, textDecoration: "underline" }}>Política de Privacidad</a>
          {" · "}
          <a href="/terminos/" style={{ ...dorado, textDecoration: "underline" }}>Términos de uso</a>
          {" · "}
          <a href="/" style={{ ...dorado, textDecoration: "underline" }}>Volver al inicio</a>
        </p>
      </div>
    </main>
  );
}
