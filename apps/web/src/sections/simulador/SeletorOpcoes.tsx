import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/lib/motion";

interface SeletorOpcoesProps {
  titulo: string;
  opcoes: readonly string[];
  valor: string;
  aoSelecionar: (opcao: string) => void;
  /** Colunas da grade de opções */
  gradeClassName: string;
}

/** Uma etapa do simulador: grupo de botões em que só uma opção fica ativa */
export function SeletorOpcoes({ titulo, opcoes, valor, aoSelecionar, gradeClassName }: SeletorOpcoesProps) {
  return (
    <fieldset>
      <legend className="block text-xs font-mono uppercase tracking-wider text-amber-400 mb-3 font-semibold">
        {titulo}
      </legend>
      <div className={`grid gap-2.5 ${gradeClassName}`}>
        {opcoes.map((opcao) => (
          <motion.button
            type="button"
            key={opcao}
            aria-pressed={valor === opcao}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() => aoSelecionar(opcao)}
            className={`py-3 px-3 rounded-xl text-xs font-medium border text-center transition-[background-color,border-color,color,box-shadow] duration-150 ${
              valor === opcao
                ? "bg-amber-500 text-stone-950 border-amber-500 font-bold shadow-lg shadow-amber-500/20"
                : "bg-stone-900/60 text-stone-400 border-white/[0.06] hover:border-stone-700"
            }`}
          >
            {opcao}
          </motion.button>
        ))}
      </div>
    </fieldset>
  );
}
