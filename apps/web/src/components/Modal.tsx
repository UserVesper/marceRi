import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useCamadaAberta } from "@/hooks/useCamadaAberta";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT, SPRING_MODAL } from "@/lib/motion";

interface ModalProps {
  aberto: boolean;
  /** Deve ser estável (setState ou useCallback) */
  aoFechar: () => void;
  /** Nome acessível do diálogo */
  rotulo: string;
  /** Classes do painel (tamanho, fundo, borda, padding) */
  className: string;
  /** Classes do fundo escurecido */
  fundoClassName?: string;
  /** Painel sobe alguns px ao abrir */
  subir?: boolean;
  children: ReactNode;
}

/**
 * Diálogo centralizado (fora do fluxo, via portal): fundo com fade, painel com
 * mola curta, fecha no clique fora e no Escape, trava a rolagem enquanto aberto.
 * O conteúdo continua visível durante a saída (AnimatePresence guarda o último render).
 */
export function Modal({
  aberto,
  aoFechar,
  rotulo,
  className,
  fundoClassName = "bg-black/85",
  subir = false,
  children
}: ModalProps) {
  const { reduced } = usePreferenciasMovimento();
  useCamadaAberta(aberto, aoFechar);

  return createPortal(
    <AnimatePresence>
      {aberto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className={`fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md p-4 sm:p-6 ${fundoClassName}`}
          onClick={aoFechar}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={rotulo}
            initial={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: subir ? 12 : 0 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: subir ? 8 : 0 }}
            transition={reduced ? { duration: 0.18 } : SPRING_MODAL}
            onClick={(e) => e.stopPropagation()}
            className={`relative shadow-2xl ${className}`}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
