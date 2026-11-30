import { CONTATO_ATELIE } from "@/data/contato";
import type { ConfiguracaoProjeto } from "@/data/simulador";

export function abrirWhatsApp(texto: string) {
  const url = `https://wa.me/${CONTATO_ATELIE.whatsappLink}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Mensagem dos botões gerais (hero, menu, botão flutuante) */
export function mensagemInteresse({ tipo, madeira, dimensao }: ConfiguracaoProjeto): string {
  return `Olá, Ateliê Ferrerlim! Gostaria de conversar sobre um projeto sob medida de ${tipo} em ${madeira} (${dimensao}).`;
}

/** Mensagem com a simulação completa */
export function mensagemSimulacao({ tipo, madeira, dimensao, acabamento }: ConfiguracaoProjeto): string {
  return `Olá, Ateliê Ferrerlim! Simulei no site um projeto de ${tipo} em ${madeira} (${dimensao}) com acabamento em ${acabamento}. Gostaria de orçar com vocês!`;
}
