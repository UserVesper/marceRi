import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BlocoConstrucao, COREOGRAFIA, SoltarNaGrade, Surgir, TituloDigitado, useColunas } from "@/construcao";
import { useSimulador } from "@/contexts/SimuladorContext";
import { PROJETOS_FERRERLIM } from "@/data/projetos";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT } from "@/lib/motion";
import type { ProjetoItem } from "@/types";
import { FiltroCategorias, type CategoriaFiltro } from "./FiltroCategorias";
import { ProjetoCard } from "./ProjetoCard";
import { ProjetoModal } from "./ProjetoModal";

/** Catálogo de obras: filtro por categoria, grade e modal de detalhes */
export function Projetos() {
  const { reduced } = usePreferenciasMovimento();
  const { configurarComProjeto } = useSimulador();
  const [categoriaAtiva, setCategoriaAtiva] = useState<CategoriaFiltro>("todas");
  const [projetoSelecionado, setProjetoSelecionado] = useState<ProjetoItem | null>(null);
  const fecharModal = useCallback(() => setProjetoSelecionado(null), []);

  // Colunas reais da grade (mesmos breakpoints do JSX), usadas pela coreografia
  const colunasProjetos = useColunas(
    { query: "(min-width: 768px)", colunas: 2 },
    { query: "(min-width: 1024px)", colunas: 3 }
  );

  const projetosFiltrados = PROJETOS_FERRERLIM.filter((p) =>
    categoriaAtiva === "todas" ? true : p.categoria === categoriaAtiva
  );

  return (
    <>
      <section id="obras" className="py-28 px-6 max-w-7xl mx-auto border-t border-white/[0.06] overflow-x-clip">
        {/* Construção: o título é digitado e o resto do cabeçalho surge em seguida */}
        <BlocoConstrucao tempo={COREOGRAFIA.projetos.cabecalho.tempo}>
          <div className="max-w-2xl mb-12">
            <Surgir faixa={COREOGRAFIA.projetos.cabecalho.rotulo} deslocamento={0}>
              <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
                Portfólio de Projetos
              </span>
            </Surgir>
            <TituloDigitado
              texto="Projetos Realizados pelo Ateliê"
              faixa={COREOGRAFIA.projetos.cabecalho.digitacao}
              cursor={COREOGRAFIA.projetos.cabecalho.cursor}
              className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]"
            />
            <Surgir faixa={COREOGRAFIA.projetos.cabecalho.texto}>
              <p className="text-stone-400 mt-3 text-sm sm:text-base leading-relaxed">
                De cozinhas planejadas em MDF a peças em madeira maciça: cada projeto é desenhado para o espaço e a
                rotina de quem vai usar.
              </p>
            </Surgir>
          </div>

          {/* Pílulas de Filtro com layoutId e física responsiva */}
          <Surgir faixa={COREOGRAFIA.projetos.cabecalho.filtros} className="flex flex-wrap items-center gap-2.5 mb-12">
            <FiltroCategorias ativa={categoriaAtiva} aoSelecionar={setCategoriaAtiva} />
          </Surgir>
        </BlocoConstrucao>

        {/* Grade de Cards com Layout PopLayout ágil (sem delay em filtros) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {projetosFiltrados.map((projeto, indice) => (
              <motion.div
                key={projeto.id}
                layout={!reduced}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
              >
                <SoltarNaGrade
                  indice={indice}
                  colunas={colunasProjetos}
                  tempo={COREOGRAFIA.projetos.cards.tempo}
                  passoColuna={COREOGRAFIA.projetos.cards.passoColuna}
                  quem={COREOGRAFIA.projetos.cards.quemPorColuna[indice % colunasProjetos] ?? "marceneiro"}
                  dica={indice === 0 ? COREOGRAFIA.projetos.cards.dicaPrimeiro : undefined}
                  className="h-full"
                >
                  <ProjetoCard projeto={projeto} aoAbrir={setProjetoSelecionado} />
                </SoltarNaGrade>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <ProjetoModal
        projeto={projetoSelecionado}
        aoFechar={fecharModal}
        aoPersonalizar={(projeto) => {
          setProjetoSelecionado(null);
          configurarComProjeto(projeto);
        }}
      />
    </>
  );
}
