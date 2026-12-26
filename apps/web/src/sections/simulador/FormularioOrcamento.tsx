import { useId, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { IconWhatsApp } from "@/components/icons";
import { useSimulador } from "@/contexts/SimuladorContext";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { SPRING_SNAPPY } from "@/lib/motion";
import { abrirWhatsApp, mensagemSimulacao } from "@/lib/whatsapp";

const CAMPO =
  "w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150";

/**
 * Envio da simulação pelo WhatsApp, com nome e observações opcionais. O estado
 * dos campos fica aqui: digitar não re-renderiza o resto da página.
 */
export function FormularioOrcamento() {
  const { hoverScale } = usePreferenciasMovimento();
  const { configuracao } = useSimulador();
  const formId = useId();
  const [nome, setNome] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    abrirWhatsApp(mensagemSimulacao(configuracao, { nome, observacoes }));
  };

  return (
    <form onSubmit={enviar} className="space-y-4">
      <div>
        <label htmlFor={`${formId}-nome`} className="block text-xs text-stone-400 mb-1">
          Seu Nome (Opcional)
        </label>
        <input
          id={`${formId}-nome`}
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Ex: Carlos Mendonça"
          className={CAMPO}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-obs`} className="block text-xs text-stone-400 mb-1">
          Observações (Opcional)
        </label>
        <textarea
          id={`${formId}-obs`}
          rows={3}
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
          placeholder="Espaço disponível, iluminação, tom do piso..."
          className={CAMPO}
        />
      </div>

      <motion.button
        type="submit"
        whileHover={hoverScale}
        whileTap={{ scale: 0.98 }}
        transition={SPRING_SNAPPY}
        className="w-full py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-base flex items-center justify-center gap-2.5 transition-[background-color] duration-150 shadow-lg shadow-emerald-500/25"
      >
        <IconWhatsApp className="w-5 h-5" /> Pedir Orçamento no WhatsApp
      </motion.button>
    </form>
  );
}
