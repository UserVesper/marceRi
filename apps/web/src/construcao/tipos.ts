import type { UseScrollOptions } from "motion/react";

/** Membros da "equipe" que constrói o site ao vivo */
export type MembroId = "marceneiro" | "design" | "acabamento" | "montagem";

export interface Membro {
  /** Nome exibido na etiqueta do cursor */
  nome: string;
  /** Cor do cursor e da etiqueta (qualquer cor CSS) */
  cor: string;
}

/** Faixa de progresso [início, fim], sempre entre 0 e 1 */
export type Faixa = readonly [number, number];

/** Offset de rolagem do Motion, ex.: ["start 0.9", "start 0.4"] */
export type OffsetRolagem = NonNullable<UseScrollOptions["offset"]>;

/**
 * Seções sem sticky: o progresso vai de 0 a 1 enquanto o elemento atravessa
 * a faixa da tela descrita pelo offset. Quanto maior a distância entre os dois
 * pontos, mais devagar a construção acontece.
 */
export interface OffsetsPorModo {
  desktop: OffsetRolagem;
  mobile: OffsetRolagem;
}

/**
 * desligado   = prefers-reduced-motion (página pronta, sem cursores)
 * tradicional = a construção já foi vista uma vez: entradas simples (fade + subida)
 */
export type ModoConstrucao = "desligado" | "tradicional" | "mobile" | "desktop";

export interface PontoCaminho {
  /** Momento (progresso local, 0–1) em que o cursor chega a este ponto */
  em: number;
  /** Posição em % da largura da camada do cursor */
  x: number;
  /** Posição em % da altura da camada do cursor */
  y: number;
  /** Curvatura do trecho que chega neste ponto (0 = reta; padrão 0.16) */
  arco?: number;
  /** Clica ao chegar (ripple + leve aperto do cursor) */
  clique?: boolean;
}

export interface Dica {
  /** Progresso local em que o tooltip aparece */
  de: number;
  /** Progresso local em que o tooltip some */
  ate: number;
  texto: string;
}

export interface TrilhaCursor {
  quem: MembroId;
  caminho: readonly PontoCaminho[];
  /** Caminho alternativo para telas pequenas (opcional) */
  caminhoMobile?: readonly PontoCaminho[];
  dicas?: readonly Dica[];
}

export interface Ponto {
  x: number;
  y: number;
}
