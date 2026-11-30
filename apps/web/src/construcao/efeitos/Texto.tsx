import { Fragment, useContext, useMemo, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { BlocoContext, useModo } from "../contexto";
import { suaveOut } from "../curvas";
import { useProgressoLocal } from "../progresso";
import { EntradaTradicional } from "../EntradaTradicional";
import { CamadaCursores, CursorNoCaminho } from "../VirtualCursor";
import type { Faixa, OffsetsPorModo, TrilhaCursor } from "../tipos";

function useProgressoBloco(): MotionValue<number> {
  const progresso = useContext(BlocoContext);
  const pronto = useMotionValue(1);
  return progresso ?? pronto;
}

/* ───────────────────────── Bloco ───────────────────────── */

interface BlocoConstrucaoProps {
  livre: OffsetsPorModo;
  faixa?: Faixa;
  className?: string;
  children: ReactNode;
}

/**
 * Calcula um progresso para o bloco e o compartilha com TituloDigitado e Surgir.
 * No modo tradicional o bloco inteiro entra de uma vez (uma entrada por container).
 */
export function BlocoConstrucao({ livre, faixa, className, children }: BlocoConstrucaoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const progresso = useProgressoLocal(ref, livre, faixa);
  return (
    <EntradaTradicional ref={ref} className={className}>
      <BlocoContext.Provider value={progresso}>{children}</BlocoContext.Provider>
    </EntradaTradicional>
  );
}

/* ───────────────────────── Surgir (conteúdo de apoio) ───────────────────────── */

interface SurgirProps {
  faixa: Faixa;
  /** Deslocamento vertical inicial em px (0 = só fade) */
  deslocamento?: number;
  className?: string;
  children: ReactNode;
}

export function Surgir({ faixa, deslocamento = 10, className, children }: SurgirProps) {
  const modo = useModo();
  const progresso = useProgressoBloco();
  const distancia = modo === "mobile" ? deslocamento * 0.6 : deslocamento;
  const opacity = useTransform(progresso, [faixa[0], faixa[1]], [0, 1]);
  const y = useTransform(progresso, [faixa[0], faixa[1]], [distancia, 0], { ease: suaveOut });

  if (modo === "desligado" || modo === "tradicional") return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

/* ───────────────────────── Título digitado ───────────────────────── */

/** Ritmo de digitação levemente irregular (determinístico), espaços um pouco mais longos */
function calcularLimiares(texto: string, [inicio, fim]: Faixa): number[] {
  const pesos = Array.from(texto).map((letra, i) =>
    letra === " " ? 1.7 : 0.75 + ((Math.sin(i * 12.9898 + letra.charCodeAt(0)) + 1) / 2) * 0.6
  );
  const total = pesos.reduce((soma, peso) => soma + peso, 0);
  let acumulado = 0;
  return pesos.map((peso) => {
    const limiar = inicio + (acumulado / total) * (fim - inicio);
    acumulado += peso;
    return limiar;
  });
}

function Caret({ opacidade, lado }: { opacidade: MotionValue<number>; lado: "esquerda" | "direita" }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-[0.08em] top-[0.14em] w-[2px] ${lado === "direita" ? "-right-[2px]" : "-left-[3px]"}`}
      style={{ opacity: opacidade }}
    >
      <span className="caret-piscando block h-full w-full rounded-full bg-amber-400" />
    </motion.span>
  );
}

interface LetraProps {
  letra: string;
  limiar: number;
  /** Até quando o caret fica depois desta letra */
  caretAte: number;
  /** Só na primeira letra: caret aparece antes dela, logo após o clique */
  caretDesde?: number;
  progresso: MotionValue<number>;
}

function Letra({ letra, limiar, caretAte, caretDesde, progresso }: LetraProps) {
  const opacidade = useTransform(progresso, (p): number => (p >= limiar ? 1 : 0));
  const caret = useTransform(progresso, (p): number => (p >= limiar && p < caretAte ? 1 : 0));
  const caretInicial = useTransform(progresso, (p): number =>
    caretDesde !== undefined && p >= caretDesde && p < limiar ? 1 : 0
  );
  return (
    <span className="relative">
      <motion.span style={{ opacity: opacidade }}>{letra}</motion.span>
      <Caret opacidade={caret} lado="direita" />
      {caretDesde !== undefined && <Caret opacidade={caretInicial} lado="esquerda" />}
    </span>
  );
}

interface TituloDigitadoProps {
  texto: string;
  faixa: Faixa;
  className?: string;
  nivel?: "h2" | "h3";
  /** Cursor que clica no "campo" (coordenadas em % do título) */
  cursor?: TrilhaCursor;
}

/**
 * O texto completo existe no HTML desde o início (cada letra só muda de opacidade),
 * então SEO e leitores de tela leem o título normalmente.
 */
export function TituloDigitado({ texto, faixa, className = "", nivel = "h2", cursor }: TituloDigitadoProps) {
  const Tag = nivel;
  const modo = useModo();
  const progresso = useProgressoBloco();
  const limiares = useMemo(() => calcularLimiares(texto, faixa), [texto, faixa]);
  const [inicio, fim] = faixa;
  const opacidadeCampo = useTransform(progresso, [inicio - 0.06, inicio - 0.02, fim + 0.04, fim + 0.1], [0, 1, 1, 0]);

  const palavras = useMemo(() => {
    const letras = Array.from(texto);
    const grupos: { letra: string; indice: number }[][] = [[]];
    letras.forEach((letra, indice) => {
      if (letra === " ") grupos.push([]);
      else grupos[grupos.length - 1]?.push({ letra, indice });
    });
    // Para cada letra, o limiar da próxima letra visível (pula espaços)
    const proximo = new Map<number, number>();
    const visiveis = letras.map((letra, i) => ({ letra, i })).filter((l) => l.letra !== " ");
    visiveis.forEach((l, k) => {
      const seguinte = visiveis[k + 1];
      proximo.set(l.i, seguinte ? (limiares[seguinte.i] ?? fim) : fim + 0.08);
    });
    return { grupos, proximo };
  }, [texto, limiares, fim]);

  if (modo === "desligado" || modo === "tradicional") return <Tag className={className}>{texto}</Tag>;

  return (
    <div className="relative">
      <Tag className={`relative ${className}`}>
        {palavras.grupos.map((grupo, g) => (
          <Fragment key={g}>
            {g > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {grupo.map(({ letra, indice }) => (
                <Letra
                  key={indice}
                  letra={letra}
                  limiar={limiares[indice] ?? inicio}
                  caretAte={palavras.proximo.get(indice) ?? fim}
                  caretDesde={indice === 0 ? inicio - 0.04 : undefined}
                  progresso={progresso}
                />
              ))}
            </span>
          </Fragment>
        ))}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-3 -inset-y-1.5 rounded-xl border border-dashed border-amber-400/45 bg-amber-400/[0.03]"
          style={{ opacity: opacidadeCampo }}
        />
      </Tag>
      {cursor && (
        <CamadaCursores>
          <CursorNoCaminho trilha={cursor} progresso={progresso} />
        </CamadaCursores>
      )}
    </div>
  );
}
