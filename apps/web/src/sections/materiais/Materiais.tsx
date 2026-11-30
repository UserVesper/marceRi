import { useCallback, useState } from "react";
import { FadeInSection } from "@/components/FadeInSection";
import { COREOGRAFIA, CopiarColar, useColunas } from "@/construcao";
import { useSimulador } from "@/contexts/SimuladorContext";
import { MADEIRAS_FERRERLIM } from "@/data/materiais";
import type { MadeiraEssencia } from "@/types";
import { MadeiraCard } from "./MadeiraCard";
import { MadeiraModal } from "./MadeiraModal";

/** Catálogo de materiais (MDF e madeiras maciças) com modal de detalhes */
export function Materiais() {
  const { configurarComMaterial } = useSimulador();
  const [madeiraDetalhe, setMadeiraDetalhe] = useState<MadeiraEssencia | null>(null);
  const fecharModal = useCallback(() => setMadeiraDetalhe(null), []);

  // Colunas reais da grade (mesmos breakpoints do JSX), usadas pela coreografia
  const colunasMateriais = useColunas(
    { query: "(min-width: 640px)", colunas: 2 },
    { query: "(min-width: 1024px)", colunas: 4 }
  );

  return (
    <>
      <section id="madeiras" className="py-28 px-6 max-w-7xl mx-auto">
        <FadeInSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
            Materiais com Procedência
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
            MDF e Madeiras Maciças
          </h2>
          <p className="text-stone-400 mt-3 text-sm sm:text-base leading-relaxed">
            Trabalhamos com MDF em todos os acabamentos (BP, laqueado, lâmina natural e resistente à umidade) e com
            madeiras maciças com Documento de Origem Florestal (DOF / Ibama).
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MADEIRAS_FERRERLIM.map((mad, idx) => (
            <CopiarColar
              key={mad.id}
              indice={idx}
              colunas={colunasMateriais}
              livre={COREOGRAFIA.materiais.livre}
              quem={COREOGRAFIA.materiais.quem}
              dicas={COREOGRAFIA.materiais.dicas}
              className="h-full"
            >
              <MadeiraCard mad={mad} onSelect={setMadeiraDetalhe} />
            </CopiarColar>
          ))}
        </div>
      </section>

      <MadeiraModal
        madeira={madeiraDetalhe}
        aoFechar={fecharModal}
        aoEscolher={(madeira) => {
          setMadeiraDetalhe(null);
          configurarComMaterial(madeira.nome);
        }}
      />
    </>
  );
}
