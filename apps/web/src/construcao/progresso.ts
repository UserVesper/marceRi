import { useContext, useEffect, useRef, type RefObject } from "react";
import { animate, inView, useMotionValue, useTransform, type AnimationPlaybackControls, type MotionValue } from "motion/react";
import { CenaContext, useModo } from "./contexto";
import { FATOR_MOBILE, GATILHO } from "./coreografias";
import { clamp01 } from "./curvas";
import type { Tempo } from "./tipos";

/** Valor do relógio que significa "já terminou" (maior que qualquer duração) */
const PRONTO = 1e6;

/**
 * Relógio (em segundos) que começa a correr quando o elemento cruza a linha de
 * gatilho e anda em velocidade constante até `total`, independente da rolagem.
 * Toca uma vez só e termina na hora se:
 *  - o elemento sai por cima da tela antes de acabar (rolagem rápida);
 *  - a pessoa toca/clica ou foca algo dentro dele.
 * Com reduced motion (ou no modo tradicional) já nasce pronto.
 */
export function useRelogio(ref: RefObject<HTMLElement | null>, total: number, ativo: boolean): MotionValue<number> {
  const modo = useModo();
  const estatico = modo === "desligado" || modo === "tradicional";
  const relogio = useMotionValue(estatico ? PRONTO : 0);
  const concluido = useRef(false);

  useEffect(() => {
    if (!ativo) return undefined;
    const el = ref.current;
    if (estatico || concluido.current || !el) {
      if (estatico || concluido.current) relogio.set(PRONTO);
      return undefined;
    }

    let controle: AnimationPlaybackControls | null = null;
    const terminar = () => {
      concluido.current = true;
      controle?.stop();
      relogio.set(PRONTO);
    };
    const pararVista = inView(
      el,
      () => {
        if (!controle && !concluido.current) {
          controle = animate(relogio, total, {
            duration: total,
            ease: "linear",
            onComplete: () => {
              concluido.current = true;
            }
          });
        }
        // Saiu da tela por cima antes de acabar: completa, para ninguém voltar e achar pela metade
        return () => {
          if (!concluido.current && el.getBoundingClientRect().bottom <= 0) terminar();
        };
      },
      { margin: modo === "desktop" ? GATILHO.desktop : GATILHO.mobile }
    );
    el.addEventListener("pointerdown", terminar, true);
    el.addEventListener("focusin", terminar);

    return () => {
      pararVista();
      el.removeEventListener("pointerdown", terminar, true);
      el.removeEventListener("focusin", terminar);
      // Troca de modo no meio (ex.: girar o celular): não deixa pela metade
      if (controle && !concluido.current) terminar();
    };
  }, [ativo, estatico, modo, ref, relogio, total]);

  return relogio;
}

/**
 * Progresso local (0–1) de um efeito, por tempo:
 * - dentro de uma <Cena> (desktop): conta a partir do gatilho da cena, depois do `atraso`;
 * - fora de cena: o próprio elemento é o gatilho.
 * `atrasoExtra` escalona itens de grade (ex.: por coluna).
 * Nada re-renderiza durante a animação: tudo corre em MotionValues.
 */
export function useProgressoLocal(
  ref: RefObject<HTMLElement | null>,
  tempo: Tempo,
  atrasoExtra = 0
): MotionValue<number> {
  const modo = useModo();
  const cena = useContext(CenaContext);
  const fator = modo === "mobile" ? FATOR_MOBILE : 1;
  const duracao = tempo.duracao * fator;
  const atraso = ((tempo.atraso ?? 0) + atrasoExtra) * fator;
  const proprio = useRelogio(ref, atraso + duracao, cena === null);
  return useTransform(cena ?? proprio, (s) => clamp01((s - atraso) / duracao));
}
