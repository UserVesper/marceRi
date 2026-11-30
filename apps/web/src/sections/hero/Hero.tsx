import { useMemo } from "react";
import { motion } from "motion/react";
import { IconWhatsApp } from "@/components/icons";
import { useContatoWhatsApp } from "@/contexts/SimuladorContext";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion";
import { HeroRevealImage } from "./HeroRevealImage";

/** Hero com entrada coreografada por hierarquia (Lead, Support, Decoration) */
export function Hero() {
  const { reduced, hoverScale } = usePreferenciasMovimento();
  const abrirWhatsApp = useContatoWhatsApp();

  const heroTitleVariants = useMemo(
    () => ({
      hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 16 },
      visible: { opacity: 1, y: 0 }
    }),
    [reduced]
  );

  const heroSubtitleVariants = useMemo(
    () => ({
      hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 10 },
      visible: { opacity: 1, y: 0 }
    }),
    [reduced]
  );

  const heroCtaVariants = useMemo(
    () => ({
      hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 8 },
      visible: { opacity: 1, y: 0 }
    }),
    [reduced]
  );

  const heroImageVariants = useMemo(
    () => ({
      hidden: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 },
      visible: { opacity: 1, scale: 1 }
    }),
    [reduced]
  );

  return (
    <section
      id="inicio"
      className="relative min-h-svh flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden"
    >
      {/* Glow sutil orgânico */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-amber-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Coluna de Texto */}
        <div className="lg:col-span-7 space-y-7">
          {/* Badge (Decoration): apenas fade junto com o título */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/25"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 opacity-80" aria-hidden="true" />
            <span>Móveis Planejados &bull; MDF & Madeira Maciça</span>
          </motion.div>

          {/* Título (Lead): conduz o movimento */}
          <motion.h1
            variants={heroTitleVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-50 leading-[1.14] tracking-[-0.03em]"
          >
            Móveis sob medida para cada ambiente. Feitos para{" "}
            <span className="relative inline-block font-serif italic font-normal">
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                atravessar gerações.
              </span>
              <span
                className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-amber-500/0 via-amber-400/80 to-amber-500/0"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          {/* Descrição (Support): deslocamento menor em onda */}
          <motion.p
            variants={heroSubtitleVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.48, delay: reduced ? 0 : 0.07, ease: EASE_OUT }}
            className="text-base sm:text-lg text-stone-300 max-w-xl leading-relaxed font-light"
          >
            No ateliê <strong className="text-stone-100 font-semibold">Ferrerlim</strong>, fazemos cozinhas,
            dormitórios, closets, home office, banheiros e peças de destaque. Trabalhamos com MDF de alta qualidade em
            todos os acabamentos e com madeira maciça, sempre com projeto 3D e montagem pela nossa equipe.
          </motion.p>

          {/* CTAs (Support) */}
          <motion.div
            variants={heroCtaVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.42, delay: reduced ? 0 : 0.13, ease: EASE_OUT }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <motion.a
              href="#obras"
              whileHover={hoverScale}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_SNAPPY}
              className="px-8 py-4 text-center text-sm font-semibold rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 transition-[background,box-shadow] duration-150 shadow-xl shadow-amber-500/15"
            >
              Ver Projetos
            </motion.a>

            <motion.button
              onClick={abrirWhatsApp}
              whileHover={hoverScale}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_SNAPPY}
              className="px-8 py-4 text-center text-sm font-semibold rounded-full bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700/80 transition-[background-color,border-color] duration-150 flex items-center justify-center gap-2.5"
            >
              <IconWhatsApp className="w-4 h-4 text-emerald-400" />
              Conversar com o Marceneiro
            </motion.button>
          </motion.div>

          {/* Stats (Decoration): fade suave */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: reduced ? 0 : 0.18, ease: EASE_OUT }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/[0.08]"
          >
            <div>
              <span className="block text-2xl font-bold font-serif text-stone-100">100%</span>
              <span className="text-xs text-stone-400">Sob Medida</span>
            </div>
            <div>
              <span className="block text-2xl font-bold font-serif text-stone-100">MDF</span>
              <span className="text-xs text-stone-400">& Madeira Maciça</span>
            </div>
            <div>
              <span className="block text-2xl font-bold font-serif text-stone-100">Vitalícia</span>
              <span className="text-xs text-stone-400">Garantia Estrutural</span>
            </div>
            <div>
              <span className="block text-2xl font-bold font-serif text-stone-100">São Paulo</span>
              <span className="text-xs text-stone-400">Ateliê Próprio</span>
            </div>
          </motion.div>
        </div>

        {/* Coluna da Fotografia com efeito Reveal (madeira bruta -> refinada) */}
        <motion.div
          variants={heroImageVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.55, delay: reduced ? 0 : 0.08, ease: EASE_OUT }}
          className="lg:col-span-5 relative"
        >
          <HeroRevealImage />
        </motion.div>
      </div>
    </section>
  );
}
