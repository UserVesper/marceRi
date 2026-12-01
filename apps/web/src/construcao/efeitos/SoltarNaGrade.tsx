import { useMemo, useRef, type ReactNode } from "react";
import { motion, useTransform } from "motion/react";
import { useModo } from "../contexto";
import { suaveInOut, suaveOut } from "../curvas";
import { useProgressoLocal } from "../progresso";
import { atrasoDaColuna, EntradaTradicional } from "../EntradaTradicional";
import { CamadaCursores, CursorNoCaminho } from "../VirtualCursor";
import type { Dica, MembroId, Tempo, TrilhaCursor } from "../tipos";

/** Linha do tempo local: carregar até a vaga, soltar (pequeno quique), assentar */
const CHEGA = 0.72;
const SOLTA = 0.86;

interface SoltarNaGradeProps {
  indice: number;
  colunas: number;
  tempo: Tempo;
  /** Escalonamento entre colunas da mesma fileira (s) */
  passoColuna: number;
  quem: MembroId;
  dica?: Dica;
  className?: string;
  children: ReactNode;
}

/**
 * O card vem "segurado" por um cursor de fora da grade (coluna da esquerda pela
 * esquerda, da direita pela direita, do meio por baixo) e cai na vaga com um leve quique.
 */
export function SoltarNaGrade({ indice, colunas, tempo, passoColuna, quem, dica, className = "", children }: SoltarNaGradeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const modo = useModo();
  const coluna = indice % colunas;
  const t = useProgressoLocal(ref, tempo, coluna * passoColuna);

  const lado = colunas === 1 ? (indice % 2 === 0 ? -1 : 1) : coluna === 0 ? -1 : coluna === colunas - 1 ? 1 : 0;
  const compacto = modo !== "desktop";
  // No mobile só um cursor por vez: apenas a primeira coluna (com 1 coluna, cada card em sequência)
  const comCursor = !compacto || coluna === 0;
  const xInicial = lado * (compacto ? 16 : 108);
  const yInicial = lado === 0 ? (compacto ? 48 : 240) : compacto ? -8 : -36;
  const giro = lado === 0 ? 2.5 : lado * -4 * (compacto ? 0.5 : 1);

  const x = useTransform(t, [0, CHEGA], [`${xInicial}%`, "0%"], { ease: suaveInOut });
  const y = useTransform(t, [0, CHEGA, SOLTA, 1], [yInicial, -12, 4, 0], { ease: [suaveOut, suaveInOut, suaveOut] });
  const rotate = useTransform(t, [0, CHEGA + 0.02], [giro, 0], { ease: suaveOut });
  const scale = useTransform(t, [0, CHEGA, SOLTA, 1], [1.04, 1.03, 0.985, 1]);
  const opacity = useTransform(t, [0, 0.16], [0, 1]);
  const sombra = useTransform(t, [0, CHEGA, SOLTA], [1, 1, 0]);

  const trilha = useMemo<TrilhaCursor>(
    () => ({
      quem,
      caminho: [
        { em: 0.02, x: 16, y: 12 },
        { em: SOLTA, x: 16, y: 12, clique: true, arco: 0 },
        { em: 1, x: 36, y: 44 }
      ],
      dicas: dica ? [dica] : []
    }),
    [quem, dica]
  );

  if (modo === "desligado" || modo === "tradicional") {
    return (
      <EntradaTradicional ref={ref} className={className} atraso={atrasoDaColuna(coluna)}>
        {children}
      </EntradaTradicional>
    );
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div className="relative h-full" style={{ x, y, rotate, scale, opacity }}>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]"
          style={{ opacity: sombra }}
        />
        {children}
        {comCursor && (
          <CamadaCursores>
            <CursorNoCaminho trilha={trilha} progresso={t} />
          </CamadaCursores>
        )}
      </motion.div>
    </div>
  );
}
