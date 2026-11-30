import { useMemo, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { useModo } from "../contexto";
import { suaveInOut } from "../curvas";
import { useProgressoLocal } from "../progresso";
import { CamadaCursores, CursorNoCaminho } from "../VirtualCursor";
import type { MembroId, OffsetsPorModo, TrilhaCursor } from "../tipos";

const PEGA = 0.16;
const SOLTA = 0.84;

interface RedimensionarPainelProps {
  livre: OffsetsPorModo;
  quem: MembroId;
  dica?: string;
  inicio: { desktop: { direita: number; baixo: number }; mobile: { direita: number; baixo: number } };
  /** Classes do item na grade */
  className?: string;
  /** Classes visuais do painel (fundo, borda, padding) */
  painelClassName: string;
  /** Raio da borda do painel (px), usado no recorte e na guia */
  raio?: number;
  children: ReactNode;
}

/**
 * O painel começa recortado com uma alça no canto; o cursor puxa a alça e ele abre
 * até o tamanho final. É recorte (clip-path), não escala: o texto nunca distorce.
 * Se alguém focar um campo dentro dele (teclado), o painel abre na hora.
 */
export function RedimensionarPainel({ livre, quem, dica, inicio, className = "", painelClassName, raio = 24, children }: RedimensionarPainelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const modo = useModo();
  const t = useProgressoLocal(ref, livre);
  const forcado = useMotionValue(0);
  const p = useTransform([t, forcado], ([a = 0, b = 0]: number[]) => Math.max(a, b));
  const ini = modo === "desktop" ? inicio.desktop : inicio.mobile;

  const aberto = useTransform(p, [PEGA, SOLTA], [0, 1], { ease: suaveInOut });
  const recorte = useTransform(aberto, (v) => `inset(0% ${ini.direita * (1 - v)}% ${ini.baixo * (1 - v)}% 0% round ${raio}px)`);
  const alcaX = useTransform(aberto, (v) => `${-ini.direita * (1 - v)}%`);
  const alcaY = useTransform(aberto, (v) => `${-ini.baixo * (1 - v)}%`);
  const guia = useTransform(p, [PEGA - 0.08, PEGA - 0.02, SOLTA, SOLTA + 0.1], [0, 1, 1, 0]);
  const opacidadeAlca = useTransform(p, [PEGA - 0.06, PEGA, SOLTA + 0.02, SOLTA + 0.1], [0, 1, 1, 0]);

  const trilha = useMemo<TrilhaCursor>(
    () => ({
      quem,
      caminho: [
        { em: 0, x: 100 - ini.direita + 22, y: 100 - ini.baixo + 34 },
        { em: PEGA, x: 100 - ini.direita, y: 100 - ini.baixo, clique: true, arco: -0.2 },
        // Mesma curva do recorte: a alça fica sempre sob a ponta do cursor
        { em: SOLTA, x: 100, y: 100, arco: 0, clique: true },
        { em: 1, x: 90, y: 116 }
      ],
      dicas: dica ? [{ de: PEGA + 0.02, ate: SOLTA - 0.02, texto: dica }] : []
    }),
    [quem, dica, ini.direita, ini.baixo]
  );

  // Fica estático também no modo tradicional: o painel do simulador não tem entrada própria
  if (modo === "desligado" || modo === "tradicional") {
    return (
      <div ref={ref} className={`${className} ${painelClassName}`}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative ${className}`} onFocusCapture={() => forcado.set(1)}>
      <motion.div className={painelClassName} style={{ clipPath: recorte }}>
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-dashed border-amber-400/40"
        style={{ opacity: guia, borderRadius: raio }}
      />
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ x: alcaX, y: alcaY, opacity: opacidadeAlca }}>
        <span className="absolute -bottom-[7px] -right-[7px] h-3.5 w-3.5 rounded-[4px] border-2 border-amber-300 bg-[#0d0c0a] shadow-md shadow-black/50" />
      </motion.div>
      <CamadaCursores>
        <CursorNoCaminho trilha={trilha} progresso={p} />
      </CamadaCursores>
    </div>
  );
}
