import { useMemo, useRef, type ReactNode } from "react";
import { motion, useTransform } from "motion/react";
import { useModo } from "../contexto";
import { suaveInOut } from "../curvas";
import { useProgressoLocal } from "../progresso";
import { EntradaTradicional } from "../EntradaTradicional";
import { CamadaCursores, CursorNoCaminho } from "../VirtualCursor";
import type { Faixa, MembroId, OffsetsPorModo, TrilhaCursor } from "../tipos";

const PEGA = 0.3;
const ENCAIXA = 0.88;

interface AjusteFinoProps {
  faixa: Faixa;
  livre: OffsetsPorModo;
  quem: MembroId;
  dica?: string;
  /** Quanto o elemento começa fora do lugar (px e graus) */
  desvio: { x: number; y: number; rotate: number };
  /** Classes de posicionamento do elemento no lugar final */
  className?: string;
  children: ReactNode;
}

/**
 * O cursor pega o elemento levemente fora do lugar e o empurra alguns pixels
 * até encaixar, com linhas-guia de alinhamento aparecendo perto do encaixe.
 */
export function AjusteFino({ faixa, livre, quem, dica, desvio, className = "", children }: AjusteFinoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const modo = useModo();
  const t = useProgressoLocal(ref, livre, faixa);
  const fator = modo === "mobile" ? 0.5 : 1;

  const x = useTransform(t, [PEGA, 0.62, 0.8, ENCAIXA], [desvio.x * fator, desvio.x * fator * 0.3, -1.5, 0], {
    ease: suaveInOut
  });
  const y = useTransform(t, [PEGA, 0.62, 0.8, ENCAIXA], [desvio.y * fator, desvio.y * fator * 0.3, 1, 0], {
    ease: suaveInOut
  });
  const rotate = useTransform(t, [PEGA, 0.72], [desvio.rotate * fator, 0], { ease: suaveInOut });
  const opacity = useTransform(t, [0, 0.12], [0, 1]);
  const guias = useTransform(t, [0.55, 0.64, 0.9, 0.98], [0, 1, 1, 0]);

  const trilha = useMemo<TrilhaCursor>(
    () => ({
      quem,
      caminho: [
        { em: 0.06, x: 120, y: 150 },
        // Pega perto do canto superior direito: a etiqueta fica fora do texto da citação
        { em: PEGA, x: 88, y: 12, clique: true, arco: -0.2 },
        // Segura o mesmo ponto do card enquanto ele desliza (o cursor viaja junto)
        { em: ENCAIXA, x: 88, y: 12, arco: 0, clique: true },
        { em: 1, x: 118, y: 90 }
      ],
      dicas: dica ? [{ de: PEGA + 0.04, ate: ENCAIXA + 0.02, texto: dica }] : []
    }),
    [quem, dica]
  );

  if (modo === "desligado" || modo === "tradicional") {
    return (
      <EntradaTradicional ref={ref} className={className} atraso={0.16}>
        {children}
      </EntradaTradicional>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 left-0 border-l border-dashed border-amber-400/70"
        style={{ opacity: guias }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 top-0 border-t border-dashed border-amber-400/70"
        style={{ opacity: guias }}
      />
      <motion.div className="relative" style={{ x, y, rotate, opacity }}>
        {children}
        <CamadaCursores>
          <CursorNoCaminho trilha={trilha} progresso={t} />
        </CamadaCursores>
      </motion.div>
    </div>
  );
}
