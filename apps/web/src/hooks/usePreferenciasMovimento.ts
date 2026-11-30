import { useReducedMotion } from "motion/react";
import { useMedia } from "@/construcao";

/**
 * reduced: prefers-reduced-motion
 * canHover: dispositivo com hover real (ponteiro fino); evita hover "grudado" no toque
 * hoverScale: leve escala de hover só onde faz sentido
 */
export function usePreferenciasMovimento() {
  const reduced = !!useReducedMotion();
  const canHover = useMedia("(hover: hover) and (pointer: fine)");
  const hoverScale = canHover && !reduced ? { scale: 1.02 } : undefined;
  return { reduced, canHover, hoverScale };
}
