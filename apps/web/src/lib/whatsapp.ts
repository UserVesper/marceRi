import { CONTATO_ATELIE } from "@/data/contato";
import type { ConfiguracaoProjeto } from "@/data/simulador";

export function abrirWhatsApp(texto: string) {
  const url = `https://wa.me/${CONTATO_ATELIE.whatsappLink}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Mensagem dos botões gerais (hero, menu, botão flutuante) */
export function mensagemInteresse({ tipo, dimensao }: ConfiguracaoProjeto): string {
  return `Olá, Marcenaria Ferrerlim! Gostaria de conversar sobre um projeto sob medida de ${tipo} (${dimensao}).`;
}

/** Mensagem com a simulação completa e o que o cliente escreveu */
export function mensagemSimulacao(
  { tipo, dimensao }: ConfiguracaoProjeto,
  { nome, observacoes }: { nome: string; observacoes: string }
): string {
  const apresentacao = nome.trim() ? ` Meu nome é ${nome.trim()}.` : "";
  const notas = observacoes.trim() ? `
Observações: ${observacoes.trim()}` : "";
  return `Olá, Marcenaria Ferrerlim!${apresentacao} Simulei no site um projeto de ${tipo} (${dimensao}). Gostaria de orçar com vocês!${notas}`;
}
