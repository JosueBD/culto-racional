"use client";

import { AnimatePresence, motion } from "framer-motion";
import SoundToggle from "@/components/SoundToggle";
import HerramientasAgentes from "@/components/HerramientasAgentes";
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
      <HerramientasAgentes />

      <footer aria-label="Información del sitio" className="pie-info">
        <a href="https://store-esbdgg.com/pages/esbdgg-ecosistema">ESBDGG Ecosistema</a>
        <a href="/quienes-somos/">Quiénes somos</a>
        <a href="/contacto/">Contacto</a>
        <a href="/terminos/">Términos de uso</a>
        <a href="/politica-de-privacidad/">Política de Privacidad</a>
      </footer>
    </AudioProvider>
  );
}
