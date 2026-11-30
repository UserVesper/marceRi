import { motion } from "motion/react";
import { CATEGORIAS_PROJETO } from "@/data/projetos";
import { SPRING_SNAPPY } from "@/lib/motion";

export type CategoriaFiltro = (typeof CATEGORIAS_PROJETO)[number]["id"];

/** Pílulas de filtro: o fundo ativo desliza entre elas (layoutId) */
export function FiltroCategorias({
  ativa: categoriaAtiva,
  aoSelecionar
}: {
  ativa: CategoriaFiltro;
  aoSelecionar: (categoria: CategoriaFiltro) => void;
}) {
  return (
    <>
      {CATEGORIAS_PROJETO.map((cat) => {
        const ativa = categoriaAtiva === cat.id;
        return (
          <motion.button
            key={cat.id}
            onClick={() => aoSelecionar(cat.id)}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className={`relative px-5 py-2.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              ativa ? "text-stone-950 font-bold" : "text-stone-400 hover:text-stone-200 hover:bg-stone-900/40"
            }`}
          >
            {ativa && (
              <motion.div
                layoutId="pill-active-bg"
                className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full shadow-md"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </motion.button>
        );
      })}
    </>
  );
}
