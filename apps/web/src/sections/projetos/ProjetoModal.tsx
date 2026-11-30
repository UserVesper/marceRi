import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconClose, IconShield } from "@/components/icons";
import { Modal } from "@/components/Modal";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion";
import type { ProjetoItem } from "@/types";

interface ProjetoModalProps {
  projeto: ProjetoItem | null;
  aoFechar: () => void;
  aoPersonalizar: (projeto: ProjetoItem) => void;
}

/** Detalhes da obra: galeria com crossfade, especificações e atalho para o simulador */
export function ProjetoModal({ projeto, aoFechar, aoPersonalizar }: ProjetoModalProps) {
  return (
    <Modal
      aberto={projeto !== null}
      aoFechar={aoFechar}
      rotulo={projeto?.titulo ?? "Detalhes da obra"}
      subir
      className="bg-[#151310] border border-white/[0.12] rounded-3xl max-w-4xl w-full max-h-[92dvh] overflow-y-auto"
    >
      {/* key: trocar de projeto reinicia a foto ativa na capa */}
      {projeto && (
        <DetalhesProjeto key={projeto.id} projeto={projeto} aoFechar={aoFechar} aoPersonalizar={aoPersonalizar} />
      )}
    </Modal>
  );
}

function DetalhesProjeto({ projeto, aoFechar, aoPersonalizar }: ProjetoModalProps & { projeto: ProjetoItem }) {
  const { hoverScale } = usePreferenciasMovimento();
  const [foto, setFoto] = useState(projeto.imagemCapa);

  return (
    <>
      {/* Botão Fechar */}
      <button
        onClick={aoFechar}
        className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-[#0d0c0a]/80 backdrop-blur-md text-stone-300 hover:text-white flex items-center justify-center border border-white/[0.1] transition-[color,transform] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        aria-label="Fechar detalhes da obra"
      >
        <IconClose className="w-4 h-4" />
      </button>

      {/* Foto Principal com crossfade ao alternar miniaturas */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-950 rounded-t-3xl">
        {/* Crossfade sobreposto: a foto nova surge sobre a anterior, sem flash escuro */}
        <AnimatePresence initial={false}>
          <motion.img
            key={foto}
            src={foto}
            alt={projeto.titulo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.1 } }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#151310] via-transparent to-transparent opacity-50 pointer-events-none" />
      </div>

      {/* Seletor de Miniaturas */}
      {projeto.fotosAdicionais.length > 0 && (
        <div className="flex items-center gap-3 px-6 sm:px-8 pt-4">
          {[projeto.imagemCapa, ...projeto.fotosAdicionais].map((url, idx) => (
            <button
              key={idx}
              onClick={() => setFoto(url)}
              className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-[border-color,opacity,transform] duration-150 active:scale-95 ${
                foto === url ? "border-amber-400 scale-105" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={url} alt={`Vista ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Conteúdo & Especificações */}
      <div className="p-6 sm:p-8 space-y-6">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
              {projeto.categoriaNome} &bull; Ano {projeto.ano}
            </span>
            <span className="text-xs font-mono text-stone-400">Ferrerlim #{projeto.id}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">{projeto.titulo}</h3>
        </div>

        <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">{projeto.descricaoCompleta}</p>

        {/* Grid de Especificações */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-[#1a1714] border border-white/[0.08]">
          <div>
            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
              Madeira Empregada
            </span>
            <span className="text-sm font-semibold text-stone-100 mt-1 block">{projeto.madeiraPrincipal}</span>
          </div>
          <div>
            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">Dimensões</span>
            <span className="text-sm font-semibold text-stone-100 mt-1 block">{projeto.dimensoes}</span>
          </div>
          <div>
            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
              Acabamento & Cura
            </span>
            <span className="text-sm font-semibold text-stone-100 mt-1 block">{projeto.acabamento}</span>
          </div>
        </div>

        {/* Destaque do Ofício */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3">
          <IconShield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-mono uppercase tracking-wide text-amber-300 font-semibold block">
              Encaixe Estrutural Manual
            </span>
            <p className="text-xs text-stone-300 mt-0.5">
              {projeto.tipoEncaixe} &mdash; {projeto.detalheArtesanal}
            </p>
          </div>
        </div>

        {/* Ações do Modal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
          <span className="text-xs text-stone-400">
            Tempo estimado de produção: <strong className="text-stone-200">{projeto.tempoProducao}</strong>
          </span>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <motion.button
              onClick={() => aoPersonalizar(projeto)}
              whileHover={hoverScale}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_SNAPPY}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-[background] duration-150"
            >
              Personalizar Esta Peça
            </motion.button>
          </div>
        </div>
      </div>
    </>
  );
}
