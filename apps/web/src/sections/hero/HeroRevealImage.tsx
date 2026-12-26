import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import madeiraBrutaImg from "@/assets/madeira-bruta.jpg";
import madeiraLisaImg from "@/assets/madeira-lisa.jpg";
import { usePreferenciasMovimento } from "@/hooks/usePreferenciasMovimento";
import { EASE_OUT } from "@/lib/motion";

const REVEAL_RADIUS_PX = 56;

function RefinedWoodLayer() {
  return (
    <img
      src={madeiraLisaImg}
      alt="Superfície de madeira nobre lixada e polida, lisa e uniforme"
      className="absolute inset-0 w-full h-full object-cover"
      draggable={false}
    />
  );
}

export function HeroRevealImage() {
  const { canHover, reduced } = usePreferenciasMovimento();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [tapRevealed, setTapRevealed] = useState(false);
  const [tapOrigin, setTapOrigin] = useState({ x: 50, y: 50 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const useSpotlight = canHover && !reduced;

  // Desenha a madeira bruta no canvas (equivalente a object-cover); o cursor "apaga" e o apagado permanece
  useEffect(() => {
    if (!useSpotlight) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const img = new Image();
    img.src = madeiraBrutaImg;

    const paint = () => {
      if (!img.complete || !img.naturalWidth) return;
      // clientWidth/Height não são afetados pelo giro do card
      const { clientWidth: width, clientHeight: height } = container;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
    };

    img.onload = paint;
    paint();
    // Redimensionar repinta (e reinicia o reveal) para não distorcer a imagem
    const ro = new ResizeObserver(paint);
    ro.observe(container);
    return () => ro.disconnect();
  }, [useSpotlight]);

  const eraseAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const last = lastPointRef.current ?? { x, y };
    ctx.globalCompositeOperation = "destination-out";
    // Traço contínuo entre os pontos para não deixar falhas em movimentos rápidos
    ctx.lineCap = "round";
    ctx.lineWidth = REVEAL_RADIUS_PX * 2;
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    lastPointRef.current = { x, y };
  }, []);

  const handlePointerEnter = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!useSpotlight) return;
      lastPointRef.current = null;
      eraseAt(e.clientX, e.clientY);
      setIsHovering(true);
    },
    [useSpotlight, eraseAt]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!useSpotlight) return;
      eraseAt(e.clientX, e.clientY);
    },
    [useSpotlight, eraseAt]
  );

  const handlePointerLeave = useCallback(() => {
    lastPointRef.current = null;
  }, []);

  const toggleTap = useCallback((clientX?: number, clientY?: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && clientX !== undefined && clientY !== undefined) {
      setTapOrigin({
        x: ((clientX - rect.left) / rect.width) * 100,
        y: ((clientY - rect.top) / rect.height) * 100
      });
    }
    setTapRevealed((v) => !v);
  }, []);

  // Toque: madeira bruta "se recolhe" em círculo a partir do ponto tocado (clip-path, GPU)
  const tapLayerStyle: CSSProperties = reduced
    ? { opacity: tapRevealed ? 0 : 1, transition: "opacity 300ms ease" }
    : {
        clipPath: `circle(${tapRevealed ? "0%" : "150%"} at ${tapOrigin.x}% ${tapOrigin.y}%)`,
        transition: "clip-path 700ms var(--ease-out)"
      };

  const revealed = useSpotlight ? isHovering : tapRevealed;

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={!useSpotlight ? (e) => toggleTap(e.clientX, e.clientY) : undefined}
      className={`relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/[0.1] shadow-2xl shadow-black/80 select-none ${
        useSpotlight ? "cursor-default" : "cursor-pointer"
      }`}
    >
      <RefinedWoodLayer />

      {/* Camada superior: madeira bruta; no desktop é um canvas que o cursor vai apagando */}
      {useSpotlight ? (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Prancha de madeira bruta natural antes do beneficiamento manual"
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <div className="absolute inset-0" style={tapLayerStyle}>
          <img
            src={madeiraBrutaImg}
            alt="Prancha de madeira bruta natural antes do beneficiamento manual"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      )}

      {/* Gradiente inferior para legibilidade */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a] via-transparent to-transparent opacity-80 pointer-events-none" />

      {/* Orientação de interação discreta */}
      {useSpotlight ? (
        <div
          className={`absolute top-5 left-5 max-w-[calc(100%-9rem)] inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono bg-[#0d0c0a]/80 backdrop-blur-md text-amber-300 border border-amber-500/25 pointer-events-none transition-[opacity,transform] duration-300 ease-[var(--ease-out)] ${
            isHovering ? "opacity-0 -translate-y-1" : "opacity-100 translate-y-0"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          Madeira bruta &bull; Passe o cursor para revelar o acabamento
        </div>
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleTap();
          }}
          className="absolute top-5 left-5 max-w-[calc(100%-9rem)] text-left inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] font-mono bg-[#0d0c0a]/85 backdrop-blur-md text-amber-300 border border-amber-500/30 active:scale-[0.97] transition-transform duration-150"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          {tapRevealed ? "Ver madeira bruta" : "Toque para revelar acabamento"}
        </button>
      )}

      {/* Tag Flutuante da Marcenaria */}
      <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#161411]/88 backdrop-blur-md border border-white/[0.1] shadow-xl pointer-events-none">
        <div className="flex items-center justify-between mb-1">
          <span className="relative h-4 flex-1 overflow-hidden text-[10px] font-mono uppercase tracking-widest text-amber-400 font-semibold">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={revealed ? "ref" : "bruta"}
                className="absolute left-0 top-0"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(2px)" }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
              >
                {revealed ? "Móvel Acabado" : "Matéria-Prima Bruta"}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
        <p className="font-serif font-bold text-stone-100 text-base">Do Projeto ao Móvel Pronto</p>
        <p className="text-xs text-stone-400 mt-1">Corte preciso &bull; Montagem própria</p>
      </div>
    </div>
  );
}
