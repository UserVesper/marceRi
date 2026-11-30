import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { useModo } from "../contexto";
import { clamp01, suaveOut } from "../curvas";
import { useProgressoLocal } from "../progresso";
import { atrasoDaColuna, EntradaTradicional } from "../EntradaTradicional";
import { CamadaCursores, CursorNoCaminho } from "../VirtualCursor";
import type { MembroId, OffsetsPorModo, PontoCaminho, TrilhaCursor } from "../tipos";

const COPIA = 0.14;
/** Momento em que cada coluna (1, 2, 3…) é colada — intervalos encurtando, como quem pega o ritmo */
const COLAR_EM = [0.34, 0.52, 0.67] as const;
const DESLIZE = 0.14;

interface CopiarColarProps {
  indice: number;
  colunas: number;
  livre: OffsetsPorModo;
  quem: MembroId;
  dicas: { copiar: string; colar: string };
  className?: string;
  children: ReactNode;
}

/**
 * O primeiro card da fileira é selecionado e copiado; cada colagem faz uma cópia
 * sair de cima dele e deslizar até a sua vaga. Em uma coluna só, vira um fade curto.
 */
export function CopiarColar({ indice, colunas, livre, quem, dicas, className = "", children }: CopiarColarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const modo = useModo();
  const t = useProgressoLocal(ref, livre);
  const coluna = indice % colunas;
  const simples = colunas === 1;
  const colarEm = COLAR_EM[Math.min(coluna, COLAR_EM.length) - 1] ?? COLAR_EM[0];

  // Distância até o primeiro card da fileira = coluna × (largura + gap). Lida só no resize.
  const passo = useMotionValue(0);
  const [proporcao, setProporcao] = useState(1.08);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observador = new ResizeObserver(() => {
      const gap = parseFloat(getComputedStyle(el.parentElement ?? el).columnGap) || 0;
      const largura = el.offsetWidth;
      passo.set(largura + gap);
      if (largura > 0) setProporcao((largura + gap) / largura);
    });
    observador.observe(el);
    return () => observador.disconnect();
  }, [passo]);

  const x = useTransform([t, passo], ([p = 0, s = 0]: number[]) => {
    if (simples || coluna === 0) return 0;
    return -coluna * s * (1 - suaveOut(clamp01((p - colarEm) / DESLIZE)));
  });
  const y = useTransform(t, (p) => (simples ? 14 * (1 - suaveOut(clamp01((p - 0.05) / 0.3))) : 0));
  const opacity = useTransform(t, (p) => {
    if (simples) return clamp01((p - 0.05) / 0.3);
    if (coluna === 0) return 1;
    if (p < colarEm - 0.004) return 0;
    return 0.85 + 0.15 * clamp01((p - colarEm) / DESLIZE);
  });
  const selecao = useTransform(t, [COPIA - 0.04, COPIA, 0.8, 0.9], [0, 1, 1, 0]);

  const temCursor = !simples && coluna === 0;
  const trilha = useMemo<TrilhaCursor>(() => {
    const ultima = colunas - 1;
    const caminho: PontoCaminho[] = [
      { em: 0, x: 46, y: 140 },
      { em: COPIA, x: 52, y: 40, clique: true, arco: 0.22 }
    ];
    for (let c = 1; c <= ultima; c++) {
      caminho.push({ em: COLAR_EM[c - 1] ?? COLAR_EM[0], x: (c * proporcao + 0.52) * 100, y: 40, clique: true, arco: 0.1 });
    }
    const fimColagem = COLAR_EM[ultima - 1] ?? COLAR_EM[0];
    caminho.push({ em: Math.min(1, fimColagem + 0.2), x: (ultima * proporcao + 0.62) * 100, y: 128 });
    return {
      quem,
      caminho,
      dicas: [
        { de: COPIA - 0.02, ate: COLAR_EM[0] - 0.04, texto: dicas.copiar },
        { de: COLAR_EM[0] - 0.02, ate: fimColagem + 0.08, texto: dicas.colar }
      ]
    };
  }, [colunas, proporcao, quem, dicas.copiar, dicas.colar]);

  if (modo === "desligado" || modo === "tradicional") {
    return (
      <EntradaTradicional ref={ref} className={className} atraso={atrasoDaColuna(coluna)}>
        {children}
      </EntradaTradicional>
    );
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div className="relative h-full" style={{ x, y, opacity }}>
        {children}
      </motion.div>
      {temCursor && (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-[20px] border-2 border-dashed border-amber-400/70"
            style={{ opacity: selecao }}
          />
          <CamadaCursores>
            <CursorNoCaminho trilha={trilha} progresso={t} />
          </CamadaCursores>
        </>
      )}
    </div>
  );
}
