import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { animate, inView, motion, useMotionValue, type AnimationPlaybackControls } from "motion/react";
import { useModo } from "./contexto";

/** Entrada única ao aparecer na tela, igual às demais seções do site */
const DURACAO = 0.45;
const DESLOCAMENTO_PX = 16;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
/** Atraso por coluna em grades: intervalos que encurtam, para soar como onda e não metrônomo */
const ATRASO_POR_COLUNA = [0, 0.07, 0.12, 0.16] as const;

export function atrasoDaColuna(coluna: number): number {
  return ATRASO_POR_COLUNA[Math.min(coluna, ATRASO_POR_COLUNA.length - 1)] ?? 0;
}

interface EntradaTradicionalProps {
  ref?: RefObject<HTMLDivElement | null>;
  atraso?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Fade + leve subida quando o elemento entra na tela (uma vez), só no modo
 * "tradicional". Nos demais modos é um div comum.
 * O que já está visível no momento em que o modo muda fica como está, sem piscar.
 */
export function EntradaTradicional({ ref, atraso = 0, className, children }: EntradaTradicionalProps) {
  const modo = useModo();
  const interno = useRef<HTMLDivElement>(null);
  const alvo = ref ?? interno;
  const animar = modo === "tradicional";
  const opacity = useMotionValue(1);
  const y = useMotionValue(0);

  useEffect(() => {
    const el = alvo.current;
    if (!animar || !el) return undefined;
    const caixa = el.getBoundingClientRect();
    if (caixa.top < window.innerHeight && caixa.bottom > 0) return undefined;

    opacity.set(0);
    y.set(DESLOCAMENTO_PX);
    const controles: AnimationPlaybackControls[] = [];
    const parar = inView(
      el,
      () => {
        const transicao = { duration: DURACAO, delay: atraso, ease: EASE_OUT };
        controles.push(animate(opacity, 1, transicao), animate(y, 0, transicao));
        parar();
      },
      { margin: "0px 0px -60px 0px" }
    );
    return () => {
      parar();
      controles.forEach((c) => c.stop());
      opacity.set(1);
      y.set(0);
    };
  }, [animar, alvo, atraso, opacity, y]);

  if (!animar) {
    return (
      <div ref={alvo} className={className}>
        {children}
      </div>
    );
  }
  return (
    <motion.div ref={alvo} className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}
