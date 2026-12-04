import { metadataDe } from "../seo";

export const metadata = metadataDe({
  title: "Contacto | Culto Racional",
  description: "Cómo contactar con Culto Racional: correo electrónico para dudas, sugerencias o eliminar tu cuenta.",
  ruta: "/contacto/",
  imagen: "portada",
});

const dorado = { color: "#d4af37" };
const parrafo = { marginTop: "8px", lineHeight: 1.6 };

export default function Contacto() {
  return (
    <main style={{ minHeight: "100vh", background: "#0c0a06", color: "rgba(255,255,255,0.85)", padding: "64px 24px 140px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <h1 style={{ ...dorado, fontSize: "2rem" }}>Contacto</h1>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Correo electrónico</h2>
          <p style={parrafo}>
            <a href="mailto:ESBDGGFe@web.store-esbdgg.com" style={{ ...dorado, textDecoration: "underline" }}>ESBDGGFe@web.store-esbdgg.com</a>
          </p>
          <p style={parrafo}>
            Escríbenos para dudas sobre el recorrido, sugerencias, problemas con tu cuenta o si
            quieres que eliminemos tu cuenta por completo.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Responsable</h2>
          <p style={parrafo}>Josué Borges Diaz — ESBDGG Ecosistema.</p>
        </section>

        <p style={{ marginTop: "32px" }}>
          <a href="/quienes-somos/" style={{ ...dorado, textDecoration: "underline" }}>Quiénes somos</a>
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
