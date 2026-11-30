import essenciaNogueiraImg from "@/assets/essencia-nogueira.jpg";
import { COREOGRAFIA, EntradaTradicional, Palco, PinturaCard } from "@/construcao";
import { DEPOIMENTOS_CLIENTES } from "@/data/depoimentos";

export function Depoimentos() {
  return (
    <section className="py-28 px-6 bg-[#110f0d] border-t border-white/[0.06]">
      <Palco alturaVh={COREOGRAFIA.depoimentos.palco.alturaVh} ancora="depoimentos">
        <div className="max-w-6xl mx-auto">
          <EntradaTradicional className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
              Reconhecimento &amp; Confiança
            </span>
            <h2 className="text-3xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
              O Que Dizem Nossos Clientes e Parceiros
            </h2>
          </EntradaTradicional>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEPOIMENTOS_CLIENTES.map((dep, index) => {
              const pintura = COREOGRAFIA.depoimentos.cards[index % COREOGRAFIA.depoimentos.cards.length];
              return (
                <PinturaCard
                  key={dep.autor}
                  faixa={pintura?.faixa}
                  livre={COREOGRAFIA.depoimentos.livre}
                  quem={pintura?.quem ?? "acabamento"}
                  dica={pintura?.dica}
                  origem={pintura?.origem ?? { x: 50, y: 40 }}
                  textura={essenciaNogueiraImg}
                  className="p-7 flex flex-col"
                  fundoClassName="rounded-2xl bg-[#161411] border border-white/[0.08]"
                  indice={index}
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-400 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-sm">
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-stone-300 italic leading-relaxed font-light">
                      &ldquo;{dep.texto}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <span className="font-serif font-bold text-stone-100 text-sm block">{dep.autor}</span>
                    <span className="text-[11px] text-amber-400 font-mono block mt-0.5">
                      {dep.local} &bull; {dep.projeto}
                    </span>
                  </div>
                </PinturaCard>
              );
            })}
          </div>
        </div>
      </Palco>
    </section>
  );
}
