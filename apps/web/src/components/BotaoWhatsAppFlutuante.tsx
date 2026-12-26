import { motion } from "motion/react";
import { useContatoWhatsApp } from "@/contexts/SimuladorContext";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { SPRING_SNAPPY } from "@/lib/motion";
import { IconWhatsApp } from "./icons";

export function BotaoWhatsAppFlutuante() {
  const { reduced, canHover } = usePreferenciasMovimento();
  const abrirWhatsApp = useContatoWhatsApp();
  return (
    <motion.button
      onClick={abrirWhatsApp}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={canHover && !reduced ? { scale: 1.04 } : undefined}
      whileTap={{ scale: 0.95 }}
      transition={{ ...SPRING_SNAPPY, opacity: { duration: 0.3, delay: 0.6 }, y: { ...SPRING_SNAPPY, delay: 0.6 } }}
      className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl flex items-center gap-2.5 border border-emerald-400/30 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      aria-label="Falar com o Marceneiro no WhatsApp"
    >
      <IconWhatsApp className="w-5 h-5" />
      <span className="hidden sm:inline-block text-xs font-bold tracking-wide">Marcenaria Online</span>
    </motion.button>
  );
}
