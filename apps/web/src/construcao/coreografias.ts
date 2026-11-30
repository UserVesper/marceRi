/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  COREOGRAFIAS DO "SITE SE CONSTRUINDO"  —  arquivo de ajuste
 * ─────────────────────────────────────────────────────────────────────────────
 *  • EQUIPE ............ nome e cor de cada cursor
 *  • palco.alturaVh .... seções presas (sticky): mais vh = construção mais lenta
 *  • livre ............. seções soltas: faixa da tela em que o elemento se constrói
 *                        ("start 0.9" = topo do elemento a 90% da altura da tela).
 *                        Pontos mais distantes = construção mais lenta.
 *  • faixa ............. dentro de uma seção presa, quando cada efeito acontece (0–1)
 *  • caminho ........... pontos do cursor em % da camada (x, y), momento (em), clique e arco
 *  • dicas / dica ...... textos dos tooltips
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Dica, Faixa, Membro, MembroId, OffsetsPorModo, Ponto, TrilhaCursor } from "./tipos";

export const EQUIPE: Record<MembroId, Membro> = {
  marceneiro: { nome: "Marceneiro", cor: "#f59e0b" },
  design: { nome: "Design", cor: "#a3b18a" },
  acabamento: { nome: "Acabamento", cor: "#e07a5f" },
  montagem: { nome: "Montagem", cor: "#c49a6c" }
};

export interface CoreografiaProjetos {
  cabecalho: {
    livre: OffsetsPorModo;
    /** Rótulo pequeno acima do título (só aparece) */
    rotulo: Faixa;
    /** Janela em que as letras do título são digitadas */
    digitacao: Faixa;
    /** Cursor que clica no "campo" do título (coordenadas em % do título) */
    cursor: TrilhaCursor;
    texto: Faixa;
    filtros: Faixa;
  };
  cards: {
    livre: OffsetsPorModo;
    /** Quem carrega o card de cada coluna (desktop) */
    quemPorColuna: readonly MembroId[];
    /** Tooltip só no primeiro card */
    dicaPrimeiro: Dica;
  };
}

export interface CoreografiaOficio {
  palco: { alturaVh: number };
  livre: OffsetsPorModo;
  foto: { faixa: Faixa; quem: MembroId; dica: string; medida: { largura: number; altura: number } };
  citacao: { faixa: Faixa; quem: MembroId; dica: string; desvio: { x: number; y: number; rotate: number } };
}

export interface CoreografiaMateriais {
  livre: OffsetsPorModo;
  quem: MembroId;
  dicas: { copiar: string; colar: string };
}

export interface CoreografiaSimulador {
  livre: OffsetsPorModo;
  quem: MembroId;
  dica: string;
  /** Recorte inicial do painel em % (quanto falta à direita e embaixo) */
  inicio: { desktop: { direita: number; baixo: number }; mobile: { direita: number; baixo: number } };
}

export interface CoreografiaDepoimentos {
  palco: { alturaVh: number };
  livre: OffsetsPorModo;
  cards: readonly { faixa: Faixa; quem: MembroId; origem: Ponto; dica?: string }[];
}

export interface Coreografia {
  projetos: CoreografiaProjetos;
  oficio: CoreografiaOficio;
  materiais: CoreografiaMateriais;
  simulador: CoreografiaSimulador;
  depoimentos: CoreografiaDepoimentos;
}

export const COREOGRAFIA: Coreografia = {
  // Projetos: título digitado + cards arrastados e soltos na grade (sem sticky)
  projetos: {
    cabecalho: {
      livre: { desktop: ["start 0.92", "start 0.38"], mobile: ["start 0.9", "start 0.5"] },
      rotulo: [0.08, 0.2],
      digitacao: [0.2, 0.72],
      cursor: {
        quem: "design",
        caminho: [
          { em: 0.02, x: 58, y: 260 },
          { em: 0.17, x: -1, y: 62, clique: true, arco: -0.22 },
          // Depois do clique, sai da frente do texto e espera à direita do título
          { em: 0.34, x: 96, y: -24, arco: 0.12 },
          { em: 0.8, x: 99, y: -18 },
          { em: 0.95, x: 112, y: -110 }
        ],
        // No celular o título quebra em duas linhas: clica na 1ª linha e espera acima, à direita do rótulo
        caminhoMobile: [
          { em: 0.02, x: 50, y: 200 },
          { em: 0.17, x: -1, y: 30, clique: true, arco: -0.22 },
          { em: 0.34, x: 66, y: -62, arco: 0.12 },
          { em: 0.8, x: 68, y: -58 },
          { em: 0.95, x: 80, y: -130 }
        ],
        dicas: [{ de: 0.18, ate: 0.74, texto: "riscando o título…" }]
      },
      texto: [0.68, 0.88],
      filtros: [0.76, 0.96]
    },
    cards: {
      livre: { desktop: ["start 0.98", "start 0.4"], mobile: ["start 0.96", "start 0.62"] },
      quemPorColuna: ["marceneiro", "design", "montagem"],
      dicaPrimeiro: { de: 0.58, ate: 0.94, texto: "encaixando…" }
    }
  },

  // Como Trabalhamos: preso na tela — caixa desenhada na foto + ajuste fino da citação
  oficio: {
    palco: { alturaVh: 190 },
    livre: { desktop: ["start 0.9", "start 0.35"], mobile: ["start 0.9", "start 0.45"] },
    foto: { faixa: [0.04, 0.52], quem: "design", dica: "tirando a medida…", medida: { largura: 60, altura: 75 } },
    citacao: { faixa: [0.5, 0.93], quem: "acabamento", dica: "ajustando margem…", desvio: { x: -30, y: 24, rotate: -3 } }
  },

  // Materiais: o primeiro card de cada fileira é copiado e colado nos outros lugares
  materiais: {
    livre: { desktop: ["start 0.95", "start 0.4"], mobile: ["start 0.95", "start 0.6"] },
    quem: "marceneiro",
    dicas: { copiar: "copiando a lâmina…", colar: "colando…" }
  },

  // Simulador: a caixa de resumo é puxada pela alça até o tamanho final
  simulador: {
    livre: { desktop: ["start 0.86", "start 0.42"], mobile: ["start 0.88", "start 0.55"] },
    quem: "montagem",
    dica: "ajustando a medida…",
    inicio: { desktop: { direita: 46, baixo: 56 }, mobile: { direita: 30, baixo: 40 } }
  },

  // Depoimentos: preso na tela — cada card recebe uma "demão" a partir do clique
  depoimentos: {
    palco: { alturaVh: 170 },
    livre: { desktop: ["start 0.92", "start 0.45"], mobile: ["start 0.92", "start 0.58"] },
    cards: [
      { faixa: [0.04, 0.5], quem: "acabamento", origem: { x: 20, y: 24 }, dica: "passando a demão…" },
      { faixa: [0.18, 0.66], quem: "marceneiro", origem: { x: 74, y: 30 } },
      { faixa: [0.36, 0.86], quem: "design", origem: { x: 32, y: 72 }, dica: "última demão…" }
    ]
  }
};
