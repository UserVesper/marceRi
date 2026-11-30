import { useContext, useLayoutEffect, useRef, type RefObject } from "react";
import { useMotionValue, useScroll, type MotionValue } from "motion/react";
import { PalcoContext, useModo } from "./contexto";
import { clamp01 } from "./curvas";
import type { Faixa, OffsetsPorModo } from "./tipos";

/**
 * Progresso local (0–1) de um efeito, sempre controlado pela rolagem:
 * - dentro de um Palco preso: recorta a faixa da seção (ex.: [0.06, 0.5]);
 * - rolando livre: progresso do próprio elemento atravessando a tela (offsets).
 * Com prefers-reduced-motion (ou no modo tradicional) fica fixo em 1 (pronto).
 * Cada efeito constrói uma única vez: ao chegar em 1, trava pronto e rolar para
 * cima não desfaz mais.
 *
 * A saída é um único MotionValue estável; nada re-renderiza durante a rolagem.
 */
export function useProgressoLocal(
  ref: RefObject<HTMLElement | null>,
  livre: OffsetsPorModo,
  faixa?: Faixa
): MotionValue<number> {
  const modo = useModo();
  const palco = useContext(PalcoContext);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: modo === "desktop" ? livre.desktop : livre.mobile
  });
  const estatico = modo === "desligado" || modo === "tradicional";
  const local = useMotionValue(estatico ? 1 : 0);
  const concluido = useRef(false);
  const inicio = faixa?.[0] ?? 0;
  const fim = faixa?.[1] ?? 1;

  useLayoutEffect(() => {
    if (estatico || concluido.current) {
      local.set(1);
      return undefined;
    }
    const fonte = palco ?? scrollYProgress;
    const mapear = (v: number) => (palco ? clamp01((v - inicio) / (fim - inicio)) : clamp01(v));
    const atualizar = (v: number) => {
      if (concluido.current) return;
      const p = mapear(v);
      if (p >= 1) concluido.current = true;
      local.set(p);
    };
    atualizar(fonte.get());
    return fonte.on("change", atualizar);
  }, [estatico, palco, scrollYProgress, local, inicio, fim]);

  return local;
}
