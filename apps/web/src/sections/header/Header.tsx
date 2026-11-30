import { useCallback, useEffect, useState } from "react";
import { motion, useMotionTemplate, useScroll, useSpring } from "motion/react";
import { LogoFerrerlim } from "@/components/LogoFerrerlim";
import { LINKS_DESKTOP } from "@/data/navegacao";
import { useCamadaAberta } from "@/hooks/useCamadaAberta";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { SPRING_SNAPPY } from "@/lib/motion";
import { MenuMobile } from "./MenuMobile";

export function Header() {
  const { reduced, canHover } = usePreferenciasMovimento();
  const [scrolled, setScrolled] = useState(false);
  const [menuMobile, setMenuMobile] = useState(false);
  const fecharMenu = useCallback(() => setMenuMobile(false), []);
  useCamadaAberta(menuMobile, fecharMenu);

  // Indicador sutil de leitura no topo
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });
  const progressTransform = useMotionTemplate`scaleX(${reduced ? scrollYProgress : smoothProgress})`;

  // Header de vidro fosco depois de rolar um pouco
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 py-4 border-b transition-[background-color,border-color,box-shadow] duration-250 ease-out ${
        scrolled
          ? "bg-[#0d0c0a]/85 backdrop-blur-xl border-white/[0.07] shadow-2xl shadow-black/40"
          : "bg-transparent border-transparent"
      }`}
    >
      {/* Indicador sutil de leitura no topo (GPU scaleX) */}
      <motion.div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/80 via-amber-400 to-amber-500/60 origin-left pointer-events-none"
        style={{ transform: progressTransform }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Marca / Logotipo com Microinteração */}
        <a
          href="#inicio"
          className="group flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl"
          aria-label="Ferrerlim Móveis Planejados e Sob Medida"
        >
          <motion.div
            whileHover={canHover && !reduced ? { rotate: 6 } : undefined}
            whileTap={{ scale: 0.95 }}
            transition={SPRING_SNAPPY}
          >
            <LogoFerrerlim className="w-9 h-9" />
          </motion.div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-tight text-stone-100 group-hover:text-amber-400 transition-colors duration-150">
              FERRERLIM
            </span>
            <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-stone-400 -mt-0.5">
              Móveis Planejados & Sob Medida
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {LINKS_DESKTOP.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group/nav relative text-stone-300 hover:text-amber-400 transition-colors duration-150 font-medium py-1"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-px bg-amber-400/80 origin-left scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-200 ease-[var(--ease-out)]"
              />
            </a>
          ))}

          <motion.a
            href="#simulador"
            whileHover={canHover && !reduced ? { scale: 1.03 } : undefined}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-full shadow-lg shadow-amber-500/20 active:shadow-none transition-[background,box-shadow] duration-150"
          >
            Pedir Orçamento
          </motion.a>
        </nav>

        {/* Botão Mobile Hamburger (44x44px touch target) */}
        <button
          onClick={() => setMenuMobile((aberto) => !aberto)}
          className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-stone-300 hover:text-white hover:bg-stone-800/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          aria-label={menuMobile ? "Fechar navegação" : "Abrir navegação"}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`h-0.5 w-full bg-current transform transition-transform duration-200 ease-out ${
                menuMobile ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition-opacity duration-200 ${menuMobile ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full bg-current transform transition-transform duration-200 ease-out ${
                menuMobile ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Menu Mobile Drawer */}
      <MenuMobile aberto={menuMobile} aoFechar={fecharMenu} />
    </header>
  );
}
