import { useCallback, useRef, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { SPRING_SNAPPY } from "@/lib/motion";
import type { MadeiraEssencia } from "@/types";

// Card de Essência com micro-inclinação 3D e brilho especular sob ponteiro fino
export function MadeiraCard({ mad, onSelect }: { mad: MadeiraEssencia; onSelect: (mad: MadeiraEssencia) => void }) {
  const { canHover, reduced } = usePreferenciasMovimento();
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerActive = canHover && !reduced;

  const targetRx = useMotionValue(0);
  const targetRy = useMotionValue(0);
  const rotX = useSpring(targetRx, { stiffness: 320, damping: 28 });
  const rotY = useSpring(targetRy, { stiffness: 320, damping: 28 });

  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);
  const sheenBackground = useMotionTemplate`radial-gradient(240px circle at ${sheenX}% ${sheenY}%, rgba(251, 191, 36, 0.10), transparent 70%)`;

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!pointerActive || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetRx.set((py - 0.5) * -5);
      targetRy.set((px - 0.5) * 5);
      sheenX.set(px * 100);
      sheenY.set(py * 100);
      sheenOpacity.set(1);
    },
    [pointerActive, targetRx, targetRy, sheenX, sheenY, sheenOpacity]
  );

  const handleMouseLeave = useCallback(() => {
    targetRx.set(0);
    targetRy.set(0);
    sheenOpacity.set(0);
  }, [targetRx, targetRy, sheenOpacity]);

  return (
    <motion.div
      ref={cardRef}
      whileTap={{ scale: 0.985 }}
      transition={SPRING_SNAPPY}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(mad)}
      style={pointerActive ? { rotateX: rotX, rotateY: rotY, transformPerspective: 900 } : undefined}
      className="group relative cursor-pointer bg-[#14120f]/80 rounded-2xl overflow-hidden border border-white/[0.08] hover:border-amber-500/40 transition-[border-color] duration-200 p-5 flex flex-col justify-between"
    >
      {pointerActive && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{ background: sheenBackground, opacity: sheenOpacity }}
        />
      )}

      <div className="relative z-0">
        <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-stone-950">
          <img
            src={mad.foto}
            alt={mad.nome}
            loading="lazy"
            className="w-full h-full object-cover hover-card-zoom transition-transform duration-350 ease-out will-change-transform"
          />
        </div>
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-serif font-bold text-lg text-stone-100 group-hover:text-amber-400 transition-colors duration-200">
            {mad.nome}
          </h3>
          <span className="text-[10px] font-mono text-amber-400">{mad.densidade}</span>
        </div>
        <span className="text-xs font-mono text-stone-400 italic block">{mad.nomeCientifico}</span>
        <p className="text-xs text-stone-300 mt-2.5 leading-relaxed line-clamp-3">{mad.caracteristica}</p>
      </div>

      <div className="relative z-0 pt-4 border-t border-white/[0.06] mt-4 flex items-center justify-between">
        <span className="text-[10px] font-mono text-stone-400 uppercase">Dureza: {mad.dureza.split("(")[0]}</span>
        <span className="text-xs text-amber-400 font-medium flex items-center gap-1">
          Ver detalhes <span className="transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
        </span>
      </div>
    </motion.div>
  );
}
