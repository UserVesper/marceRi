import { useMemo, useRef, type ReactNode } from "react";
import { motion, useTransform } from "motion/react";
import { useModo } from "../contexto";
import { suaveOut } from "../curvas";
import { useProgressoLocal } from "../progresso";
import { atrasoDaColuna, EntradaTradicional } from "../EntradaTradicional";
import { CamadaCursores, CursorNoCaminho } from "../VirtualCursor";
import type { Faixa, MembroId, OffsetsPorModo, Ponto, TrilhaCursor } from "../tipos";

const CLIQUE = 0.22;

interface PinturaCardProps {
  /** Faixa dentro da seção presa (ignorada quando a seção rola livre) */
  faixa?: Faixa;
  livre: OffsetsPorModo;
  quem: MembroId;
  dica?: string;
  /** Ponto do clique, em % do card */
  origem: Ponto;
  /** Textura sutil de madeira no fundo pintado */
  textura?: string;
  /** Layout do card (padding, flex) */
  className?: string;
  /** Fundo, borda e raio do card */
  fundoClassName: string;
  /** Posição na grade (só escalona a entrada do modo tradicional) */
  indice?: number;
  children: ReactNode;
}

/**
 * Um clique e a "demão" se espalha em círculo a partir do ponto clicado
 * (clip-path circle). O conteúdo aparece quando a tinta cobre o card.
 */
export function PinturaCard({ faixa, livre, quem, dica, origem, textura, className = "", fundoClassName, indice = 0, children }: PinturaCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const modo = useModo();
  const t = useProgressoLocal(ref, livre, faixa);

  const raio = useTransform(t, [CLIQUE, 0.72], [0, 150], { ease: suaveOut });
  const recorte = useTransform(raio, (r) => `circle(${r}% at ${origem.x}% ${origem.y}%)`);
  const vazio = useTransform(t, [0.4, 0.72], [1, 0]);
  const opacidadeConteudo = useTransform(t, [0.56, 0.86], [0, 1]);
  const yConteudo = useTransform(t, [0.56, 0.86], [10, 0], { ease: suaveOut });

  const trilha = useMemo<TrilhaCursor>(
    () => ({
      quem,
      caminho: [
        { em: 0, x: origem.x + 28, y: origem.y + 70 },
        { em: CLIQUE, x: origem.x, y: origem.y, clique: true, arco: 0.24 },
        { em: 0.62, x: origem.x + 5, y: origem.y + 6, arco: 0.1 },
        { em: 0.92, x: origem.x + 36, y: origem.y + 95 }
      ],
      dicas: dica ? [{ de: CLIQUE, ate: 0.66, texto: dica }] : []
    }),
    [quem, dica, origem.x, origem.y]
  );

  const fundoTextura = textura ? (
    <img src={textura} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-[0.09]" />
  ) : null;

  if (modo === "desligado" || modo === "tradicional") {
    return (
      <EntradaTradicional
        ref={ref}
        atraso={atrasoDaColuna(indice)}
        className={`relative overflow-hidden ${className} ${fundoClassName}`}
      >
        {fundoTextura}
        <div className="relative flex flex-1 flex-col justify-between">{children}</div>
      </EntradaTradicional>
    );
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-dashed border-white/15"
        style={{ opacity: vazio }}
      />
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${fundoClassName}`}
        style={{ clipPath: recorte }}
      >
        {fundoTextura}
      </motion.div>
      <motion.div className="relative flex flex-1 flex-col justify-between" style={{ opacity: opacidadeConteudo, y: yConteudo }}>
        {children}
      </motion.div>
      <CamadaCursores>
        <CursorNoCaminho trilha={trilha} progresso={t} />
      </CamadaCursores>
    </div>
  );
}
