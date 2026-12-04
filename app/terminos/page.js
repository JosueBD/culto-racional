import { metadataDe } from "../seo";

export const metadata = metadataDe({
  title: "Términos de uso | Culto Racional",
  description: "Condiciones de uso de Culto Racional: uso gratuito, cuentas, contenido y contacto.",
  ruta: "/terminos/",
  imagen: "portada",
});

const dorado = { color: "#d4af37" };
const parrafo = { marginTop: "8px", lineHeight: 1.6 };
const enlace = { ...dorado, textDecoration: "underline" };

export default function Terminos() {
  return (
    <main style={{ minHeight: "100vh", background: "#0c0a06", color: "rgba(255,255,255,0.85)", padding: "64px 24px 140px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <h1 style={{ ...dorado, fontSize: "2rem" }}>Términos de uso</h1>
        <p style={{ opacity: 0.7, fontSize: "0.9rem" }}>Última actualización: 3 de diciembre de 2026</p>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Uso de la aplicación</h2>
          <p style={parrafo}>
            Culto Racional es una aplicación gratuita de enseñanza bíblica de Josué Borges Diaz
            (ESBDGG Ecosistema). Al usarla aceptas estos términos. Puedes usarla como invitado o
            con una cuenta.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Tu cuenta</h2>
          <p style={parrafo}>
            Si creas una cuenta, eres responsable de guardar tu contraseña y de lo que se haga con
            ella. Puedes pedir que eliminemos tu cuenta en cualquier momento escribiendo a{" "}
            <a href="mailto:ESBDGGFe@web.store-esbdgg.com" style={enlace}>ESBDGGFe@web.store-esbdgg.com</a>.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Contenido</h2>
          <p style={parrafo}>
            Los textos, audios, imágenes y el diseño del recorrido pertenecen a Culto Racional.
            Puedes usarlos para tu edificación personal y compartir el enlace libremente; no está
            permitido copiarlos para venderlos o publicarlos como propios sin permiso.
          </p>
          <p style={parrafo}>
            El contenido es enseñanza bíblica y no sustituye el consejo pastoral, médico,
            psicológico ni de ningún otro profesional.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Uso correcto</h2>
          <p style={parrafo}>
            No está permitido intentar acceder a cuentas ajenas, dañar el funcionamiento de la
            aplicación ni usarla para fines ilegales.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Disponibilidad y cambios</h2>
          <p style={parrafo}>
            Hacemos lo posible para que la aplicación funcione siempre, pero no podemos garantizar
            que esté disponible sin interrupciones. Estos términos pueden actualizarse; la fecha de
            arriba indica la última versión.
          </p>
        </section>

        <section style={{ marginTop: "32px" }}>
          <h2 style={dorado}>Privacidad</h2>
          <p style={parrafo}>
            Cómo tratamos tus datos se explica en la{" "}
            <a href="/politica-de-privacidad/" style={enlace}>Política de Privacidad</a>.
          </p>
        </section>

        <p style={{ marginTop: "32px" }}>
          <a href="/quienes-somos/" style={enlace}>Quiénes somos</a>
          {" · "}
          <a href="/contacto/" style={enlace}>Contacto</a>
          {" · "}
          <a href="/" style={enlace}>Volver al inicio</a>
        </p>
      </div>
    </main>
  );
}
