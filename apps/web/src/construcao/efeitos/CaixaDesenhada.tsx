import { useMemo, useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useTransform } from "motion/react";
import { useModo } from "../contexto";
import { suaveInOut } from "../curvas";
import { useProgressoLocal } from "../progresso";
import { EntradaTradicional } from "../EntradaTradicional";
import { CamadaCursores, CursorNoCaminho, EtiquetaDinamica } from "../VirtualCursor";
import type { Faixa, MembroId, OffsetsPorModo, TrilhaCursor } from "../tipos";

/** Linha do tempo local: chegada do cursor, arrasto da caixa, preenchimento */
const CLIQUE = 0.18;
const FIM_ARRASTO = 0.78;

interface CaixaDesenhadaProps {
  faixa: Faixa;
  livre: OffsetsPorModo;
  quem: MembroId;
  dica?: string;
  /** Medida exibida junto ao cursor enquanto arrasta (cm) */
  medida?: { largura: number; altura: number };
  /** Raio da borda do conteúdo final (px) */
  raio?: number;
  className?: string;
  children: ReactNode;
}

/**
 * O cursor arrasta um retângulo tracejado do canto superior esquerdo ao inferior
 * direito e o conteúdo preenche a área logo atrás (clip-path + transform).
 */
export function CaixaDesenhada({ faixa, livre, quem, dica, medida, raio = 24, className = "", children }: CaixaDesenhadaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const modo = useModo();
  const t = useProgressoLocal(ref, livre, faixa);

  const arraste = useTransform(t, [CLIQUE, FIM_ARRASTO], [0, 1], { ease: suaveInOut });
  const resto = useTransform(arraste, (d) => (1 - d) * 100);
  // O conteúdo preenche logo atrás do retângulo
  const preenchido = useTransform(t, [CLIQUE + 0.04, FIM_ARRASTO + 0.04], [100, 0], { ease: suaveInOut });

  const recorteConteudo = useMotionTemplate`inset(0% ${preenchido}% ${preenchido}% 0% round ${raio}px)`;
  const recorteSelecao = useMotionTemplate`inset(0% ${resto}% ${resto}% 0%)`;
  const recorteBordaDireita = useMotionTemplate`inset(0% 0% ${resto}% 0%)`;
  const recorteBordaBaixo = useMotionTemplate`inset(0% ${resto}% 0% 0%)`;
  const deslocamento = useTransform(resto, (r) => `${-r}%`);
  const opacidadeMoldura = useTransform(t, [CLIQUE - 0.03, CLIQUE + 0.01, FIM_ARRASTO + 0.06, FIM_ARRASTO + 0.18], [0, 1, 1, 0]);

  const textoMedida = useTransform(arraste, (d) =>
    medida ? `${Math.round(d * medida.largura)} × ${Math.round(d * medida.altura)} cm` : ""
  );
  const opacidadeMedida = useTransform(t, [CLIQUE + 0.02, CLIQUE + 0.06, FIM_ARRASTO - 0.02, FIM_ARRASTO + 0.06], [0, 1, 1, 0]);

  const trilha = useMemo<TrilhaCursor>(
    () => ({
      quem,
      caminho: [
        { em: 0, x: -16, y: -14 },
        { em: CLIQUE, x: 0, y: 0, clique: true, arco: 0.22 },
        // Trecho reto com a mesma curva do arrasto: o canto da caixa acompanha a ponta do cursor
        { em: FIM_ARRASTO, x: 100, y: 100, arco: 0 },
        { em: 0.96, x: 114, y: 76, arco: 0.2 }
      ],
      dicas: dica ? [{ de: CLIQUE - 0.02, ate: FIM_ARRASTO - 0.04, texto: dica }] : []
    }),
    [quem, dica]
  );

  if (modo === "desligado" || modo === "tradicional") {
    return (
      <EntradaTradicional ref={ref} className={className}>
        {children}
      </EntradaTradicional>
    );
  }

  const tracejado = "border-dashed border-amber-400/80";

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ clipPath: recorteConteudo }}>{children}</motion.div>

      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ opacity: opacidadeMoldura }}>
        <motion.div
          className={`absolute inset-0 border-l-2 border-t-2 bg-amber-400/[0.05] ${tracejado}`}
          style={{ clipPath: recorteSelecao }}
        />
        <motion.div
          className={`absolute inset-0 border-r-2 ${tracejado}`}
          style={{ x: deslocamento, clipPath: recorteBordaDireita }}
        />
        <motion.div
          className={`absolute inset-0 border-b-2 ${tracejado}`}
          style={{ y: deslocamento, clipPath: recorteBordaBaixo }}
        />
      </motion.div>

      <CamadaCursores>
        <CursorNoCaminho
          trilha={trilha}
          progresso={t}
          extras={medida ? <EtiquetaDinamica texto={textoMedida} opacidade={opacidadeMedida} /> : undefined}
        />
      </CamadaCursores>
    </div>
  );
}
