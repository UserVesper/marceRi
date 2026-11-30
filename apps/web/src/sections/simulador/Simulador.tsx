import { FadeInSection } from "@/components/FadeInSection";
import { useSimulador } from "@/contexts/SimuladorContext";
import { ACABAMENTOS, DIMENSOES, MATERIAIS_SIMULADOR, TIPOS_MOVEL } from "@/data/simulador";
import { FormularioOrcamento } from "./FormularioOrcamento";
import { ResumoSimulacao } from "./ResumoSimulacao";
import { SeletorOpcoes } from "./SeletorOpcoes";

/** Simulador de projeto sob medida: 4 etapas, resumo em tempo real e pedido de orçamento */
export function Simulador() {
  const { configuracao, alterar } = useSimulador();

  return (
    <section id="simulador" className="py-28 px-6 bg-[#13110e] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <FadeInSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
            Simulador Ferrerlim
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
            Planeje Seu Móvel Sob Medida
          </h2>
          <p className="text-stone-400 mt-3 text-sm sm:text-base leading-relaxed">
            Selecione os parâmetros fundamentais para receber uma estimativa técnica detalhada e cronograma do ateliê.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Controles do Simulador */}
          <div className="lg:col-span-7 bg-[#171411] border border-white/[0.08] p-6 sm:p-8 rounded-3xl space-y-6">
            <SeletorOpcoes
              titulo="1. Tipologia do Móvel"
              opcoes={TIPOS_MOVEL}
              valor={configuracao.tipo}
              aoSelecionar={(v) => alterar("tipo", v)}
              gradeClassName="grid-cols-2 sm:grid-cols-4"
            />
            <SeletorOpcoes
              titulo="2. Material"
              opcoes={MATERIAIS_SIMULADOR}
              valor={configuracao.madeira}
              aoSelecionar={(v) => alterar("madeira", v)}
              gradeClassName="grid-cols-2 sm:grid-cols-4"
            />
            <SeletorOpcoes
              titulo="3. Escala & Dimensões Estimadas"
              opcoes={DIMENSOES}
              valor={configuracao.dimensao}
              aoSelecionar={(v) => alterar("dimensao", v)}
              gradeClassName="grid-cols-1 sm:grid-cols-3"
            />
            <SeletorOpcoes
              titulo="4. Tipo de Acabamento"
              opcoes={ACABAMENTOS}
              valor={configuracao.acabamento}
              aoSelecionar={(v) => alterar("acabamento", v)}
              gradeClassName="grid-cols-1 sm:grid-cols-2"
            />
          </div>

          {/* Painel Resumo em Tempo Real & Formulário */}
          <div className="lg:col-span-5 bg-[#171411] border border-amber-500/30 p-6 sm:p-8 rounded-3xl space-y-6">
            <ResumoSimulacao />
            <FormularioOrcamento />
          </div>
        </div>
      </div>
    </section>
  );
}
