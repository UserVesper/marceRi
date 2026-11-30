import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconCheck, IconWhatsApp } from "@/components/icons";
import { useSimulador } from "@/contexts/SimuladorContext";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion";
import { abrirWhatsApp, mensagemSimulacao } from "@/lib/whatsapp";

/**
 * Pedido de orçamento. O estado dos campos fica aqui: digitar não re-renderiza
 * o resto da página. Formulário e confirmação trocam com cross-fade.
 */
export function FormularioOrcamento() {
  const { reduced, hoverScale } = usePreferenciasMovimento();
  const { configuracao } = useSimulador();
  const formId = useId();
  const [formNome, setFormNome] = useState("");
  const [formTelefone, setFormTelefone] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMensagem, setFormMensagem] = useState("");
  const [formEnviado, setFormEnviado] = useState(false);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    setFormEnviado(true);
  };

  return (
    <AnimatePresence mode="wait">
      {formEnviado ? (
        <motion.div
          key="success"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: EASE_OUT }}
          className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center space-y-3"
        >
          <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center mx-auto">
            <IconCheck className="w-5 h-5" draw={!reduced} />
          </div>
          <h4 className="font-serif font-bold text-lg text-stone-100">Solicitação Recebida no Ateliê!</h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            Entraremos em contato com a viabilidade técnica e croquis preliminar em até 24 horas úteis.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(3px)" }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          onSubmit={enviar}
          className="space-y-4"
        >
          <div>
            <label htmlFor={`${formId}-nome`} className="block text-xs text-stone-400 mb-1">
              Seu Nome Completo
            </label>
            <input
              id={`${formId}-nome`}
              type="text"
              required
              value={formNome}
              onChange={(e) => setFormNome(e.target.value)}
              placeholder="Ex: Carlos Mendonça"
              className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${formId}-tel`} className="block text-xs text-stone-400 mb-1">
                Telefone / WhatsApp
              </label>
              <input
                id={`${formId}-tel`}
                type="tel"
                required
                value={formTelefone}
                onChange={(e) => setFormTelefone(e.target.value)}
                placeholder="(11) 98765-4321"
                className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
              />
            </div>
            <div>
              <label htmlFor={`${formId}-email`} className="block text-xs text-stone-400 mb-1">
                E-mail
              </label>
              <input
                id={`${formId}-email`}
                type="email"
                required
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                placeholder="carlos@exemplo.com"
                className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${formId}-msg`} className="block text-xs text-stone-400 mb-1">
              Notas Especiais de Arquitetura (Opcional)
            </label>
            <textarea
              id={`${formId}-msg`}
              rows={2}
              value={formMensagem}
              onChange={(e) => setFormMensagem(e.target.value)}
              placeholder="Espaço disponível na sala de jantar, iluminação, tom do piso..."
              className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <motion.button
              type="submit"
              whileHover={hoverScale}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_SNAPPY}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-sm tracking-wide transition-[background] duration-150 shadow-lg shadow-amber-500/20"
            >
              Solicitar Orçamento Formal
            </motion.button>

            <button
              type="button"
              onClick={() => abrirWhatsApp(mensagemSimulacao(configuracao))}
              className="w-full py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98]"
            >
              <IconWhatsApp className="w-4 h-4" /> Enviar Configuração no WhatsApp
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
