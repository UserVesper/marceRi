import { createContext, useContext, useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useModo } from "./contexto";
import { EQUIPE } from "./coreografias";
import { avaliarCaminho, clamp01, DURACAO_RIPPLE, pressaoNoCaminho } from "./curvas";
import type { Dica, MembroId, PontoCaminho, TrilhaCursor } from "./tipos";

/* ───────────────────────── Camada (referência de coordenadas) ───────────────────────── */

interface TamanhoCamada {
  largura: MotionValue<number>;
  altura: MotionValue<number>;
}

const CamadaContext = createContext<TamanhoCamada | null>(null);

function useCamada(): TamanhoCamada {
  const camada = useContext(CamadaContext);
  if (!camada) throw new Error("Cursores precisam estar dentro de <CamadaCursores>");
  return camada;
}

/**
 * Camada sobreposta ao elemento-alvo. As posições dos cursores (em %) são relativas
 * a ela, então acompanham qualquer tamanho de tela. O tamanho só é lido no resize.
 */
export function CamadaCursores({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const largura = useMotionValue(0);
  const altura = useMotionValue(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const medir = () => {
      largura.set(el.offsetWidth);
      altura.set(el.offsetHeight);
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => observador.disconnect();
  }, [largura, altura]);

  const valor = useMemo(() => ({ largura, altura }), [largura, altura]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 select-none">
      <CamadaContext.Provider value={valor}>{children}</CamadaContext.Provider>
    </div>
  );
}

/* ───────────────────────── Cursor (visual) ───────────────────────── */

interface VirtualCursorProps {
  membro: MembroId;
  /** Posição em px dentro da camada */
  x: MotionValue<number>;
  y: MotionValue<number>;
  opacidade: MotionValue<number>;
  /** 0–1: quanto o botão está apertado */
  pressao?: MotionValue<number>;
  /** Tooltips e extras abaixo da etiqueta */
  children?: ReactNode;
}

/**
 * Seta SVG com etiqueta de nome. Os textos usam ::before + data-attribute,
 * assim não entram no conteúdo textual da página (SEO e leitores de tela).
 */
export function VirtualCursor({ membro, x, y, opacidade, pressao, children }: VirtualCursorProps) {
  const { nome, cor } = EQUIPE[membro];
  const semPressao = useMotionValue(0);
  const escala = useTransform(pressao ?? semPressao, (p) => 1 - p * 0.14);

  return (
    <motion.div
      className="absolute left-0 top-0 will-change-transform"
      style={{ x, y, opacity: opacidade, scale: escala, transformOrigin: "2px 2px" }}
    >
      <svg width="22" height="24" viewBox="0 0 22 24" className="block drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)]">
        <path
          d="M2.5 1.8v17.6l4.6-4.2 3.3 7.2 3.1-1.4-3.3-7.1 6.3-.3L2.5 1.8Z"
          fill={cor}
          stroke="#f5f1eb"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <div className="absolute left-[15px] top-[19px] flex flex-col items-start gap-1">
        <span
          data-rotulo={nome}
          className="whitespace-nowrap rounded-full px-2 py-[3px] text-[10px] font-mono font-semibold leading-none text-[#1c1410] shadow-md shadow-black/40 before:content-[attr(data-rotulo)]"
          style={{ backgroundColor: cor }}
        />
        {children}
      </div>
    </motion.div>
  );
}

/* ───────────────────────── Tooltip ───────────────────────── */

function DicaCursor({ dica, progresso, cor }: { dica: Dica; progresso: MotionValue<number>; cor: string }) {
  const margem = Math.min(0.03, (dica.ate - dica.de) / 4);
  const opacidade = useTransform(progresso, [dica.de, dica.de + margem, dica.ate - margem, dica.ate], [0, 1, 1, 0]);
  const y = useTransform(progresso, [dica.de, dica.de + margem], [-3, 0]);
  return (
    <motion.span
      data-texto={dica.texto}
      className="whitespace-nowrap rounded-md border bg-[#0d0c0a]/90 px-2 py-1 text-[10.5px] italic leading-none text-stone-200 shadow-lg shadow-black/50 before:content-[attr(data-texto)]"
      style={{ opacity: opacidade, y, borderColor: `${cor}66` }}
    />
  );
}

/** Extra com texto dinâmico (ex.: medida crescendo enquanto a caixa é desenhada) */
export function EtiquetaDinamica({
  texto,
  opacidade
}: {
  texto: MotionValue<string>;
  opacidade: MotionValue<number>;
}) {
  return (
    <motion.span
      className="whitespace-nowrap rounded-md bg-[#0d0c0a]/90 px-2 py-1 font-mono text-[10px] leading-none text-amber-300 shadow-lg shadow-black/50"
      style={{ opacity: opacidade }}
    >
      {texto}
    </motion.span>
  );
}

/* ───────────────────────── Ripple ───────────────────────── */

function Ondulacao({ ponto, progresso, cor }: { ponto: PontoCaminho; progresso: MotionValue<number>; cor: string }) {
  const { largura, altura } = useCamada();
  const x = useTransform(largura, (w) => (ponto.x / 100) * w - 14);
  const y = useTransform(altura, (h) => (ponto.y / 100) * h - 14);
  const fase = useTransform(progresso, (p) => clamp01((p - ponto.em) / DURACAO_RIPPLE));
  const escala = useTransform(fase, (f) => 0.35 + f * 1.4);
  const opacidade = useTransform(fase, (f) => (f <= 0 || f >= 1 ? 0 : 0.7 * (1 - f)));
  return (
    <motion.span
      className="absolute left-0 top-0 h-7 w-7 rounded-full border-2"
      style={{ x, y, scale: escala, opacity: opacidade, borderColor: cor }}
    />
  );
}

/* ───────────────────────── Cursor guiado por caminho ───────────────────────── */

interface CursorNoCaminhoProps {
  trilha: TrilhaCursor;
  progresso: MotionValue<number>;
  /** Elementos extras sob a etiqueta (ex.: medida dinâmica) */
  extras?: ReactNode;
}

/**
 * Cursor que percorre os pontos de uma trilha conforme o progresso da rolagem.
 * Aparece no primeiro ponto e some no último; clica onde o ponto pede.
 */
export function CursorNoCaminho({ trilha, progresso, extras }: CursorNoCaminhoProps) {
  const { largura, altura } = useCamada();
  const modo = useModo();
  const { dicas = [], quem } = trilha;
  const caminho = modo === "mobile" && trilha.caminhoMobile ? trilha.caminhoMobile : trilha.caminho;
  const { cor } = EQUIPE[quem];

  const x = useTransform([progresso, largura], ([p = 0, w = 0]: number[]) => (avaliarCaminho(caminho, p).x / 100) * w);
  const y = useTransform([progresso, altura], ([p = 0, h = 0]: number[]) => (avaliarCaminho(caminho, p).y / 100) * h);
  const pressao = useTransform(progresso, (p) => pressaoNoCaminho(caminho, p));

  const inicio = caminho[0]?.em ?? 0;
  const fim = caminho[caminho.length - 1]?.em ?? 1;
  const fade = Math.min(0.05, (fim - inicio) / 4);
  const opacidade = useTransform(progresso, [inicio, inicio + fade, fim - fade, fim], [0, 1, 1, 0]);

  return (
    <>
      {caminho
        .filter((ponto) => ponto.clique)
        .map((ponto) => (
          <Ondulacao key={`${ponto.em}-${ponto.x}-${ponto.y}`} ponto={ponto} progresso={progresso} cor={cor} />
        ))}
      <VirtualCursor membro={quem} x={x} y={y} opacidade={opacidade} pressao={pressao}>
        {dicas.map((dica) => (
          <DicaCursor key={`${dica.de}-${dica.texto}`} dica={dica} progresso={progresso} cor={cor} />
        ))}
        {extras}
      </VirtualCursor>
    </>
  );
}
