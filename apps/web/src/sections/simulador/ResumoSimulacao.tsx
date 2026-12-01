import { AnimatePresence, motion } from "motion/react";
import { COREOGRAFIA, RedimensionarPainel } from "@/construcao";
import { useSimulador } from "@/contexts/SimuladorContext";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT } from "@/lib/motion";

/** Resumo em tempo real: cada valor troca com um fade curto */
export function ResumoSimulacao() {
  const { reduced } = usePreferenciasMovimento();
  const { tipo, madeira, dimensao, acabamento } = useSimulador().configuracao;

  return (
    <>
      <div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block mb-1">
          Resumo da Simulação
        </span>
        <AnimatePresence mode="wait">
          <motion.h3
            key={tipo}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="text-2xl font-serif font-bold text-stone-100"
          >
            {tipo} sob medida
          </motion.h3>
        </AnimatePresence>
      </div>

      {/* Caixa de resumo: puxada pela alça até o tamanho final */}
      <RedimensionarPainel
        tempo={COREOGRAFIA.simulador.tempo}
        quem={COREOGRAFIA.simulador.quem}
        dica={COREOGRAFIA.simulador.dica}
        inicio={COREOGRAFIA.simulador.inicio}
        raio={16}
        painelClassName="space-y-3 p-4 rounded-2xl bg-[#12100d] border border-white/[0.06] text-xs"
      >
        {[
          { label: "Madeira:", value: madeira },
          { label: "Dimensão:", value: dimensao },
          { label: "Acabamento:", value: acabamento }
        ].map((row) => (
          <div key={row.label} className="flex justify-between py-1 border-b border-white/[0.04] gap-4">
            <span className="text-stone-400 shrink-0">{row.label}</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={row.value}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14, ease: EASE_OUT }}
                className="text-stone-200 font-medium text-right"
              >
                {row.value}
              </motion.span>
            </AnimatePresence>
          </div>
        ))}
        <div className="flex justify-between py-1">
          <span className="text-stone-400">Tempo de Ateliê:</span>
          <span className="text-amber-400 font-semibold font-mono">4 a 6 semanas</span>
        </div>
      </RedimensionarPainel>
    </>
  );
}
