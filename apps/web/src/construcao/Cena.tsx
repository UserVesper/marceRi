import { useRef, type ReactNode } from "react";
import { CenaContext, useModo } from "./contexto";
import { useRelogio } from "./progresso";
import type { Tempo } from "./tipos";

/** Duração total de uma cena: o fim do efeito que termina por último */
export function duracaoDaCena(tempos: readonly Tempo[]): number {
  return Math.max(0, ...tempos.map((t) => (t.atraso ?? 0) + t.duracao));
}

interface CenaProps {
  /** Tempos dos efeitos de dentro (para saber quando a cena acaba) */
  tempos: readonly Tempo[];
  id?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Agrupa efeitos que contam uma história em sequência (ex.: foto desenhada e
 * depois a citação encaixada). Um gatilho só para todos; cada efeito entra no
 * seu `atraso`. Só agrupa no desktop: no mobile o layout empilha e cada efeito
 * dispara quando ele mesmo aparece.
 */
export function Cena({ tempos, id, className, children }: CenaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const agrupa = useModo() === "desktop";
  const relogio = useRelogio(ref, duracaoDaCena(tempos), agrupa);
  return (
    <div ref={ref} id={id} className={className}>
      <CenaContext.Provider value={agrupa ? relogio : null}>{children}</CenaContext.Provider>
    </div>
  );
}
