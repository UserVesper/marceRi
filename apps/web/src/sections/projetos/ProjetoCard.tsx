import { IconArrowRight } from "@/components/icons";
import type { ProjetoItem } from "@/types";

export function ProjetoCard({ projeto, aoAbrir }: { projeto: ProjetoItem; aoAbrir: (projeto: ProjetoItem) => void }) {
  return (
    <article
      onClick={() => aoAbrir(projeto)}
      className="group h-full cursor-pointer bg-[#14120f]/80 rounded-2xl overflow-hidden border border-white/[0.08] hover:border-amber-500/50 transition-[border-color,box-shadow] duration-200 hover:shadow-2xl hover:shadow-black/70 flex flex-col justify-between"
    >
      {/* Imagem do Card */}
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-stone-950">
          <img
            src={projeto.imagemCapa}
            alt={projeto.titulo}
            loading="lazy"
            className="w-full h-full object-cover hover-card-zoom transition-transform duration-350 ease-out will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14120f] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-200" />
          {projeto.ano && (
            <span className="absolute top-3.5 right-3.5 text-[10px] font-mono bg-[#0d0c0a]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-amber-400 border border-white/[0.08]">
              {projeto.ano}
            </span>
          )}
        </div>

        {/* Detalhes do Card */}
        <div className="p-6">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-semibold block mb-1.5">
            {projeto.categoriaNome}
          </span>
          <h3 className="text-xl font-serif font-bold text-stone-100 group-hover:text-amber-400 transition-colors duration-150">
            {projeto.titulo}
          </h3>
          <p className="text-stone-400 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
            {projeto.descricaoCurta}
          </p>
        </div>
      </div>

      {/* Rodapé do Card com Meta */}
      <div className="px-6 pb-6 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-stone-400">
        <span className="truncate max-w-[200px] text-stone-300 font-medium">
          {projeto.madeiraPrincipal?.split("&")[0]}
        </span>
        <span className="text-amber-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-200 ease-out">
          Examinar <IconArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
}
