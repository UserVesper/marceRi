/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  COREOGRAFIAS DO "SITE SE CONSTRUINDO"  —  arquivo de ajuste
 * ─────────────────────────────────────────────────────────────────────────────
 *  Cada efeito dispara quando entra na tela (GATILHO) e anda sozinho, em
 *  velocidade constante, até o fim. Rolar rápido ou parar não muda o ritmo.
 *
 *  • EQUIPE ............ nome e cor de cada cursor
 *  • GATILHO ........... linha da tela que dispara (-18% = topo do elemento a 82% da altura)
 *  • FATOR_MOBILE ...... multiplica todas as durações no celular
 *  • tempo ............. { duracao, atraso } em segundos
 *  • faixa ............. janela (0–1) dentro da linha do tempo de um bloco
 *  • caminho ........... pontos do cursor em % da camada (x, y), momento (em), clique e arco
 *  • dicas / dica ...... textos dos tooltips
 *
 *  Como os tempos foram pensados:
 *  • Um gesto de cursor (ir até algo e clicar) leva 0,3–0,5 s: rápido como uma
 *    pessoa real, lento o bastante para o olho acompanhar.
 *  • Arrastar, digitar ou "pintar" (o trabalho em si) leva ~1 s: é o que se quer mostrar.
 *  • Nenhuma seção passa de ~2,8 s do gatilho ao fim: quem parou para ler não espera.
 *  • Itens lado a lado entram em onda curta (~0,1 s entre colunas), não em fila.
 *  • No celular tudo é 20% mais rápido: a rolagem lá é mais rápida e a tela mostra menos de cada vez.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Dica, Faixa, Membro, MembroId, Ponto, Tempo, TrilhaCursor } from "./tipos";

export const GATILHO = { desktop: "0px 0px -18% 0px", mobile: "0px 0px -12% 0px" } as const;
export const FATOR_MOBILE = 0.8;

export const EQUIPE: Record<MembroId, Membro> = {
  marceneiro: { nome: "Marceneiro", cor: "#f59e0b" },
  design: { nome: "Design", cor: "#a3b18a" },
  acabamento: { nome: "Acabamento", cor: "#e07a5f" },
  montagem: { nome: "Montagem", cor: "#c49a6c" }
};

export interface CoreografiaProjetos {
  cabecalho: {
    tempo: Tempo;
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
    tempo: Tempo;
    /** Atraso entre colunas da mesma fileira (s) */
    passoColuna: number;
    /** Quem carrega o card de cada coluna (desktop) */
    quemPorColuna: readonly MembroId[];
    /** Tooltip só no primeiro card */
    dicaPrimeiro: Dica;
  };
}

export interface CoreografiaOficio {
  foto: { tempo: Tempo; quem: MembroId; dica: string; medida: { largura: number; altura: number } };
  citacao: { tempo: Tempo; quem: MembroId; dica: string; desvio: { x: number; y: number; rotate: number } };
}

export interface CoreografiaMateriais {
  /** Uma fileira inteira (copiar + colar nas outras vagas) */
  tempo: Tempo;
  quem: MembroId;
  dicas: { copiar: string; colar: string };
}

export interface CoreografiaSimulador {
  tempo: Tempo;
  quem: MembroId;
  dica: string;
  /** Recorte inicial do painel em % (quanto falta à direita e embaixo) */
  inicio: { desktop: { direita: number; baixo: number }; mobile: { direita: number; baixo: number } };
}

export interface CoreografiaDepoimentos {
  cards: readonly { tempo: Tempo; quem: MembroId; origem: Ponto; dica?: string }[];
}

export interface Coreografia {
  projetos: CoreografiaProjetos;
  oficio: CoreografiaOficio;
  materiais: CoreografiaMateriais;
  simulador: CoreografiaSimulador;
  depoimentos: CoreografiaDepoimentos;
}

export const COREOGRAFIA: Coreografia = {
  // Projetos: título digitado + cards arrastados e soltos na grade
  projetos: {
    cabecalho: {
      // 2,4 s: clique no campo em ~0,4 s, título digitado em ~1,1 s (~26 letras/s), resto surge junto
      tempo: { duracao: 3, atraso: 0 },
      rotulo: [0.04, 0.14],
      digitacao: [0.2, 0.68],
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
        dicas: [{ de: 0.18, ate: 0.7, texto: "riscando o título…" }]
      },
      texto: [0.64, 0.84],
      filtros: [0.72, 0.94]
    },
    cards: {
      // 1,2 s por card: ~0,85 s carregando até a vaga + ~0,35 s soltando com quique.
      // Cada fileira dispara quando aparece; colunas em onda de 0,12 s
      tempo: { duracao: 1.7 },
      passoColuna: 0.12,
      quemPorColuna: ["marceneiro", "design", "montagem"],
      dicaPrimeiro: { de: 0.58, ate: 0.94, texto: "encaixando…" }
    }
  },

  // Como Trabalhamos (uma cena no desktop): a caixa é desenhada na foto e, logo antes
  // de terminar, a citação é empurrada até encaixar. Total ≈ 2,75 s
  oficio: {
    // 1,6 s: chega e clica em ~0,3 s, arrasta a caixa por ~1 s, a foto termina de preencher
    foto: { tempo: { duracao: 2}, quem: "design", dica: "tirando a medida…", medida: { largura: 60, altura: 75 } },
    // Começa 0,25 s antes da foto acabar (vira um gesto contínuo, não uma fila); 1,4 s de ajuste fino
    citacao: {
      tempo: { duracao: 5, atraso: 1.35 },
      quem: "acabamento",
      dica: "ajustando margem…",
      desvio: { x: -30, y: 24, rotate: -3 }
    }
  },

  // Materiais: o primeiro card da fileira é copiado e colado nas outras vagas.
  // 2 s por fileira: copia em ~0,3 s e cola uma vaga a cada ~0,35 s
  materiais: {
    tempo: { duracao: 3 },
    quem: "marceneiro",
    dicas: { copiar: "copiando a lâmina…", colar: "colando…" }
  },

  // Simulador: a caixa de resumo é puxada pela alça. 1,5 s: pega em ~0,25 s, puxa por ~1 s
  simulador: {
    tempo: { duracao: 2 },
    quem: "montagem",
    dica: "ajustando a medida…",
    inicio: { desktop: { direita: 46, baixo: 56 }, mobile: { direita: 30, baixo: 40 } }
  },

  // Depoimentos (uma cena no desktop): uma demão por card, da esquerda para a direita.
  // 1,3 s cada, começando a cada 0,35 s: as três se sobrepõem como uma onda. Total ≈ 2 s
  depoimentos: {
    cards: [
      { tempo: { duracao: 1.5 }, quem: "acabamento", origem: { x: 20, y: 24 }, dica: "passando a demão…" },
      { tempo: { duracao: 1.5, atraso: 0.35 }, quem: "marceneiro", origem: { x: 74, y: 30 } },
      { tempo: { duracao: 1.5, atraso: 0.7 }, quem: "design", origem: { x: 32, y: 72 }, dica: "última demão…" }
    ]
  }
};
