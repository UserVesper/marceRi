import type { PontoCaminho, Ponto } from "./tipos";

export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/** Ease-in-out cúbico: arranque e chegada suaves, como a mão de alguém movendo o mouse */
export const suaveInOut = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Ease-out cúbico: desacelera ao chegar */
export const suaveOut = (t: number): number => 1 - Math.pow(1 - t, 3);

const ARCO_PADRAO = 0.16;

/**
 * Posição do cursor no progresso p. Cada trecho é uma curva de Bézier quadrática
 * (o ponto de controle sai da reta pelo "arco"), percorrida com ease-in-out —
 * por isso o cursor nunca anda em linha reta nem em velocidade constante.
 */
export function avaliarCaminho(caminho: readonly PontoCaminho[], p: number): Ponto {
  const primeiro = caminho[0];
  if (!primeiro) return { x: 0, y: 0 };
  if (p <= primeiro.em) return { x: primeiro.x, y: primeiro.y };

  for (let i = 1; i < caminho.length; i++) {
    const a = caminho[i - 1];
    const b = caminho[i];
    if (!a || !b || p > b.em) continue;

    const duracao = b.em - a.em;
    const t = duracao <= 0 ? 1 : suaveInOut((p - a.em) / duracao);
    const arco = b.arco ?? ARCO_PADRAO;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const cx = (a.x + b.x) / 2 - dy * arco;
    const cy = (a.y + b.y) / 2 + dx * arco;
    const u = 1 - t;
    return {
      x: u * u * a.x + 2 * u * t * cx + t * t * b.x,
      y: u * u * a.y + 2 * u * t * cy + t * t * b.y
    };
  }

  const ultimo = caminho[caminho.length - 1] ?? primeiro;
  return { x: ultimo.x, y: ultimo.y };
}

const APERTO_ANTES = 0.025;
const APERTO_DEPOIS = 0.04;

/** 0 → 1 → 0 em volta de cada clique do caminho (o cursor "aperta" o botão) */
export function pressaoNoCaminho(caminho: readonly PontoCaminho[], p: number): number {
  let pressao = 0;
  for (const ponto of caminho) {
    if (!ponto.clique) continue;
    const d = p - ponto.em;
    if (d > -APERTO_ANTES && d < 0) pressao = Math.max(pressao, (d + APERTO_ANTES) / APERTO_ANTES);
    else if (d >= 0 && d < APERTO_DEPOIS) pressao = Math.max(pressao, 1 - d / APERTO_DEPOIS);
  }
  return pressao;
}

/** Duração (em progresso local) da onda do ripple depois do clique */
export const DURACAO_RIPPLE = 0.09;
