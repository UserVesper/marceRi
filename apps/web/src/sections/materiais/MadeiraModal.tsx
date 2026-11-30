import { IconClose } from "@/components/icons";
import { Modal } from "@/components/Modal";
import type { MadeiraEssencia } from "@/types";

interface MadeiraModalProps {
  madeira: MadeiraEssencia | null;
  aoFechar: () => void;
  /** "Configurar projeto com este material" */
  aoEscolher: (madeira: MadeiraEssencia) => void;
}

export function MadeiraModal({ madeira, aoFechar, aoEscolher }: MadeiraModalProps) {
  return (
    <Modal
      aberto={madeira !== null}
      aoFechar={aoFechar}
      rotulo={madeira?.nome ?? "Detalhes do material"}
      fundoClassName="bg-black/80"
      className="bg-[#171411] border border-white/[0.12] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5"
    >
      {madeira && (
        <>
          <button
            onClick={aoFechar}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-stone-900/80 text-stone-300 hover:text-white flex items-center justify-center border border-white/[0.1] transition-[color,transform] duration-150 active:scale-95"
            aria-label="Fechar"
          >
            <IconClose className="w-4 h-4" />
          </button>

          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-stone-950">
            <img src={madeira.foto} alt={madeira.nome} className="w-full h-full object-cover" />
          </div>

          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-1">
              {madeira.nomeCientifico}
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-100">{madeira.nome}</h3>
          </div>

          <div className="space-y-3 text-xs text-stone-300">
            <p>
              <strong className="text-stone-100">Tonalidade:</strong> {madeira.tom}
            </p>
            <p>
              <strong className="text-stone-100">Dureza / Resistência:</strong> {madeira.dureza}
            </p>
            <p>
              <strong className="text-stone-100">Densidade Específica:</strong> {madeira.densidade}
            </p>
            <p>
              <strong className="text-stone-100">Origem & Manejo:</strong> {madeira.origem}
            </p>
            <p>
              <strong className="text-stone-100">Uso Recomendado:</strong> {madeira.usoIdeal}
            </p>
          </div>

          <button
            onClick={() => aoEscolher(madeira)}
            className="w-full py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            Configurar Projeto com este Material
          </button>
        </>
      )}
    </Modal>
  );
}
