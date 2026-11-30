import { useEffect } from "react";

/** Quantas camadas (modais, menu) estão abertas ao mesmo tempo */
let camadasAbertas = 0;

/**
 * Enquanto uma camada sobreposta está aberta: trava a rolagem da página e
 * fecha com Escape. `fechar` deve ser estável (setState ou useCallback).
 */
export function useCamadaAberta(aberta: boolean, fechar: () => void) {
  useEffect(() => {
    if (!aberta) return undefined;
    camadasAbertas += 1;
    document.body.style.overflow = "hidden";
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
    };
    window.addEventListener("keydown", aoTeclar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      camadasAbertas -= 1;
      if (camadasAbertas === 0) document.body.style.overflow = "";
    };
  }, [aberta, fechar]);
}
