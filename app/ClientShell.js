"use client";

import { AnimatePresence, motion } from "framer-motion";
import SoundToggle from "@/components/SoundToggle";
import { AudioProvider } from "@/context/AudioContext";

export default function ClientShell({ children }) {
  return (
    <AudioProvider>
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <SoundToggle />

      <a href="https://store-esbdgg.com/pages/esbdgg-ecosistema"
        style={{
          position: "fixed",
          bottom: "20px",
          left: "20px",
          zIndex: 1000,
          color: "white",
          fontSize: "13px",
          textDecoration: "none",
          opacity: 0.7,
        }}
      >
        ESBDGG Ecosistema →
      </a>

      <nav aria-label="Información del sitio"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "4px",
          fontSize: "13px",
          opacity: 0.7,
        }}
      >
        <a href="/quienes-somos/" style={{ color: "white", textDecoration: "none" }}>Quiénes somos</a>
        <a href="/contacto/" style={{ color: "white", textDecoration: "none" }}>Contacto</a>
        <a href="/terminos/" style={{ color: "white", textDecoration: "none" }}>Términos de uso</a>
        <a href="/politica-de-privacidad/" style={{ color: "white", textDecoration: "none" }}>Política de Privacidad</a>
      </nav>
    </AudioProvider>
  );
}
