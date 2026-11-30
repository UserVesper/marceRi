import { AnimatePresence, motion } from "motion/react";
import { IconWhatsApp } from "@/components/icons";
import { useContatoWhatsApp } from "@/contexts/SimuladorContext";
import { LINKS_MOBILE } from "@/data/navegacao";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT } from "@/lib/motion";

/** Gaveta do menu no mobile: abre de cima para baixo (clip-path), links em onda curta */
export function MenuMobile({ aberto, aoFechar }: { aberto: boolean; aoFechar: () => void }) {
  const { reduced } = usePreferenciasMovimento();
  const abrirWhatsApp = useContatoWhatsApp();

  return (
    <AnimatePresence>
      {aberto && (
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="md:hidden bg-[#110f0d]/95 backdrop-blur-xl border-b border-stone-800/80 px-6 py-6"
        >
          <div className="flex flex-col gap-4 text-base font-serif">
            {LINKS_MOBILE.map((item, i) => (
              <motion.a
                key={item.href}
                onClick={aoFechar}
                href={item.href}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: reduced ? 0 : 0.04 + i * 0.035, ease: EASE_OUT }}
                className="text-stone-300 hover:text-amber-400 py-1 transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
            <div className="pt-3 border-t border-stone-800/80 flex flex-col gap-3">
              <a
                onClick={aoFechar}
                href="#simulador"
                className="w-full text-center py-3 rounded-xl bg-amber-500 text-stone-950 font-sans font-bold text-sm tracking-wide active:scale-[0.98] transition-transform duration-150"
              >
                Iniciar Projeto Sob Medida &rarr;
              </a>
              <button
                onClick={() => {
                  aoFechar();
                  abrirWhatsApp();
                }}
                className="w-full py-3 rounded-xl bg-stone-900 border border-stone-700/80 text-emerald-400 font-sans text-xs font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform duration-150"
              >
                <IconWhatsApp className="w-4 h-4" />
                Atendimento Direto no WhatsApp
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
