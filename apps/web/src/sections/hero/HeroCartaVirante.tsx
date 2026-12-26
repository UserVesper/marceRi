import { useState, type CSSProperties } from "react";
import { PROJETOS_FERRERLIM } from "@/data/projetos";
import { HeroRevealImage } from "./HeroRevealImage";

const FACE = "[backface-visibility:hidden]";

/** A face escondida some no meio do giro (nem todo navegador respeita backface com blur) */
const visibilidade = (visivel: boolean): CSSProperties => ({
  opacity: visivel ? 1 : 0,
  transition: "opacity 0s linear 350ms"
});

/** Foto do hero: um móvel sorteado na frente e o "antes e depois" da madeira no verso */
export function HeroCartaVirante() {
  // Sorteado uma vez por visita: virar o card não troca o móvel
  const [projeto] = useState(() => PROJETOS_FERRERLIM[Math.floor(Math.random() * PROJETOS_FERRERLIM.length)]);
  const [virado, setVirado] = useState(false);

  if (!projeto) return <HeroRevealImage />;

  return (
    <div className="relative [perspective:1200px]">
      <div
        className="relative [transform-style:preserve-3d] transition-transform duration-700 ease-[var(--ease-out)]"
        style={{ transform: virado ? "rotateY(180deg)" : "none" }}
      >
        {/* Verso: fica no fluxo e dá o tamanho do card */}
        <div inert={!virado} className={`${FACE} [transform:rotateY(180deg)]`} style={visibilidade(virado)}>
          <HeroRevealImage />
        </div>

        {/* Frente: o móvel sorteado */}
        <div inert={virado} className={`absolute inset-0 ${FACE}`} style={visibilidade(!virado)}>
          <div className="relative h-full rounded-3xl overflow-hidden border border-white/[0.1] shadow-2xl shadow-black/80 bg-stone-950">
            <img src={projeto.imagemCapa} alt={projeto.titulo} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a] via-transparent to-transparent opacity-80 pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#161411]/88 backdrop-blur-md border border-white/[0.1] shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-semibold block mb-1">
                {projeto.categoriaNome}
              </span>
              <p className="font-serif font-bold text-stone-100 text-base">{projeto.titulo}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Fora da parte que gira: o botão fica sempre no mesmo lugar */}
      <button
        type="button"
        onClick={() => setVirado((v) => !v)}
        aria-label={virado ? "Voltar para a foto do móvel" : "Virar para ver o antes e depois da madeira"}
        className="absolute top-5 right-5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium bg-black/25 hover:bg-black/60 backdrop-blur-sm text-white/60 hover:text-white border border-white/15 transition-[background-color,color,transform] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
      >
        <span aria-hidden="true">{virado ? "↺" : "↻"}</span>
        {virado ? "Voltar" : "Virar"}
      </button>
    </div>
  );
}
