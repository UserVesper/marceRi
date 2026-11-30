import { AjusteFino, CaixaDesenhada, COREOGRAFIA, EntradaTradicional, Palco } from "@/construcao";
import { PILARES_OFICIO } from "@/data/oficio";

/** Como trabalhamos: foto e citação são "construídas"; texto e pilares ficam legíveis */
export function Oficio() {
  return (
    <section className="py-28 px-6 bg-[#12100d] border-y border-white/[0.06]">
      <Palco alturaVh={COREOGRAFIA.oficio.palco.alturaVh} ancora="oficio">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Fotografia do Ateliê: o cursor desenha a caixa e a foto preenche */}
          <div className="lg:col-span-5 relative">
            <CaixaDesenhada
              faixa={COREOGRAFIA.oficio.foto.faixa}
              livre={COREOGRAFIA.oficio.livre}
              quem={COREOGRAFIA.oficio.foto.quem}
              dica={COREOGRAFIA.oficio.foto.dica}
              medida={COREOGRAFIA.oficio.foto.medida}
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/[0.1] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=80"
                  alt="Ferramentas tradicionais de marcenaria de alta precisão no ateliê Ferrerlim"
                  className="w-full h-full object-cover"
                />
              </div>
            </CaixaDesenhada>

            {/* Citação Flutuante do Marceneiro: empurrada alguns pixels até encaixar */}
            <AjusteFino
              faixa={COREOGRAFIA.oficio.citacao.faixa}
              livre={COREOGRAFIA.oficio.livre}
              quem={COREOGRAFIA.oficio.citacao.quem}
              dica={COREOGRAFIA.oficio.citacao.dica}
              desvio={COREOGRAFIA.oficio.citacao.desvio}
              className="absolute -bottom-6 -right-6 max-w-xs hidden sm:block"
            >
              <div className="p-6 rounded-2xl bg-[#1b1814] border border-amber-500/30 shadow-2xl">
                <p className="font-serif italic text-amber-200/90 text-sm leading-relaxed">
                  &ldquo;Móvel bom é o que se encaixa no espaço e na rotina de quem usa, seja em MDF ou em madeira
                  maciça.&rdquo;
                </p>
                <span className="text-xs font-mono text-stone-400 mt-2 block font-normal">
                  &mdash; Rodrigo Ferrerlim, Ateliê
                </span>
              </div>
            </AjusteFino>
          </div>

          {/* Texto e pilares ficam legíveis desde o início (só a foto e a citação são "construídas");
            no modo tradicional entram juntos, logo depois da foto */}
          <EntradaTradicional atraso={0.08} className="lg:col-span-7 space-y-6">
            <div className="space-y-6">
              <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block font-semibold">
                Como Trabalhamos
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
                Do Projeto 3D à Montagem, Tudo Feito por Nós
              </h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                No ateliê <strong className="text-stone-100 font-semibold">Ferrerlim</strong>, cada projeto começa com
                medição técnica no local e um projeto 3D aprovado por você. Escolhemos o material certo para cada uso:
                MDF para armários e planejados, MDF resistente à umidade para áreas molhadas e madeira maciça para peças
                que pedem esse caráter.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {PILARES_OFICIO.map((step) => (
                <div key={step.num} className="p-5 rounded-2xl bg-[#171411] border border-white/[0.08]">
                  <span className="text-amber-400 font-mono text-xs font-bold block mb-1">
                    {step.num}. {step.title}
                  </span>
                  <p className="text-xs text-stone-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </EntradaTradicional>
        </div>
      </Palco>
    </section>
  );
}
