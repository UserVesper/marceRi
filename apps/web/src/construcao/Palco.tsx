import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useScroll } from "motion/react";
import { PalcoContext, useModo } from "./contexto";

/** Altura do header fixo + folga: o conteúdo só fica preso se couber abaixo dele */
const ESPACO_RESERVADO_PX = 80 + 32;

interface PalcoProps {
  /** Altura do container (vh). Mais altura = construção mais lenta */
  alturaVh: number;
  /** id usado pelos links do menu (#oficio, #depoimentos…) */
  ancora: string;
  children: ReactNode;
}

/**
 * Container alto + conteúdo sticky. Só prende no desktop e quando o conteúdo
 * cabe na tela; caso contrário rola livre e cada efeito usa o próprio progresso.
 * A âncora fica no ponto em que a construção termina, então os links do menu
 * levam direto à seção pronta.
 */
export function Palco({ alturaVh, ancora, children }: PalcoProps) {
  const modo = useModo();
  const trilhaRef = useRef<HTMLDivElement>(null);
  const conteudoRef = useRef<HTMLDivElement>(null);
  const [cabe, setCabe] = useState(true);
  const { scrollYProgress } = useScroll({ target: trilhaRef, offset: ["start start", "end end"] });

  useLayoutEffect(() => {
    const el = conteudoRef.current;
    if (!el) return undefined;
    const avaliar = () => setCabe(el.offsetHeight <= window.innerHeight - ESPACO_RESERVADO_PX);
    const observador = new ResizeObserver(avaliar);
    observador.observe(el);
    window.addEventListener("resize", avaliar);
    return () => {
      observador.disconnect();
      window.removeEventListener("resize", avaliar);
    };
  }, []);

  const preso = modo === "desktop" && cabe;

  return (
    <div ref={trilhaRef} className="relative" style={preso ? { height: `${alturaVh}vh` } : undefined}>
      <span
        id={ancora}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={preso ? { top: "calc(100% - 100vh)", scrollMarginTop: 0 } : { top: 0, scrollMarginTop: "7rem" }}
      />
      <div className={preso ? "sticky top-0 flex h-screen flex-col justify-center pt-20" : undefined}>
        <div ref={conteudoRef}>
          <PalcoContext.Provider value={preso ? scrollYProgress : null}>{children}</PalcoContext.Provider>
        </div>
      </div>
    </div>
  );
}
