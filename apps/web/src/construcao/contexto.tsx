import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import type { MotionValue } from "motion/react";
import type { ModoConstrucao } from "./tipos";

/** Assina uma media query sem setState em efeito (useSyncExternalStore) */
export function useMedia(query: string): boolean {
  const assinar = useCallback(
    (avisar: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    [query]
  );
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(query).matches,
    () => false
  );
}

const ModoContext = createContext<ModoConstrucao>("desligado");

/** Relógio (s) da <Cena> que agrupa efeitos. null = cada efeito dispara sozinho */
export const CenaContext = createContext<MotionValue<number> | null>(null);

/** Progresso local de um BlocoConstrucao, lido por TituloDigitado e Surgir */
export const BlocoContext = createContext<MotionValue<number> | null>(null);

/** Folga (px) para considerar que a rolagem chegou ao fim da página */
const FOLGA_FIM_PX = 8;
/** Atraso da troca para o modo tradicional: maior que a cena mais longa (~2,8 s) */
const ESPERA_TROCA_MS = 3200;

export function ProvedorConstrucao({ children }: { children: ReactNode }) {
  const reduzir = useMedia("(prefers-reduced-motion: reduce)");
  const desktop = useMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  // Só em memória: ao recarregar o site, a construção volta do zero
  const [vista, setVista] = useState(false);
  const construindo = !reduzir && !vista;

  // Depois de rolar o site inteiro uma vez, a construção dá lugar às entradas tradicionais
  useEffect(() => {
    if (!construindo) return undefined;
    let espera: number | undefined;
    const verificar = () => {
      const fim = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY < fim - FOLGA_FIM_PX || espera !== undefined) return;
      // Espera o que acabou de disparar lá embaixo (ex.: depoimentos) terminar antes de trocar
      espera = window.setTimeout(() => setVista(true), ESPERA_TROCA_MS);
    };
    window.addEventListener("scroll", verificar, { passive: true });
    return () => {
      window.removeEventListener("scroll", verificar);
      window.clearTimeout(espera);
    };
  }, [construindo]);

  const modo: ModoConstrucao = reduzir ? "desligado" : vista ? "tradicional" : desktop ? "desktop" : "mobile";
  return <ModoContext.Provider value={modo}>{children}</ModoContext.Provider>;
}

export function useModo(): ModoConstrucao {
  return useContext(ModoContext);
}

/** Colunas reais da grade, seguindo os mesmos breakpoints do Tailwind usados no JSX */
export function useColunas(
  medio: { query: string; colunas: number },
  grande: { query: string; colunas: number }
): number {
  const ehMedio = useMedia(medio.query);
  const ehGrande = useMedia(grande.query);
  if (ehGrande) return grande.colunas;
  if (ehMedio) return medio.colunas;
  return 1;
}
