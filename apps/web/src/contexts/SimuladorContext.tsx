import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  CONFIGURACAO_INICIAL,
  TIPO_POR_CATEGORIA,
  type ConfiguracaoProjeto
} from "@/data/simulador";
import { abrirWhatsApp, mensagemInteresse } from "@/lib/whatsapp";
import type { ProjetoItem } from "@/types";

interface SimuladorContexto {
  configuracao: ConfiguracaoProjeto;
  alterar: (campo: keyof ConfiguracaoProjeto, valor: string) => void;
  /** "Personalizar esta peça": copia o tipo do projeto e rola até o simulador */
  configurarComProjeto: (projeto: ProjetoItem) => void;
}

const Contexto = createContext<SimuladorContexto | null>(null);

function irParaSimulador() {
  document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
}

/**
 * Configuração do simulador, compartilhada porque o modal de projeto
 * a preenche e os botões de WhatsApp a citam na mensagem.
 */
export function SimuladorProvider({ children }: { children: ReactNode }) {
  const [configuracao, setConfiguracao] = useState(CONFIGURACAO_INICIAL);

  const alterar = useCallback((campo: keyof ConfiguracaoProjeto, valor: string) => {
    setConfiguracao((atual) => ({ ...atual, [campo]: valor }));
  }, []);

  const configurarComProjeto = useCallback((projeto: ProjetoItem) => {
    setConfiguracao((atual) => ({ ...atual, tipo: TIPO_POR_CATEGORIA[projeto.categoria] }));
    irParaSimulador();
  }, []);

  const valor = useMemo(
    () => ({ configuracao, alterar, configurarComProjeto }),
    [configuracao, alterar, configurarComProjeto]
  );
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useSimulador(): SimuladorContexto {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error("useSimulador precisa estar dentro de <SimuladorProvider>");
  return contexto;
}

/** Abre o WhatsApp com a mensagem padrão, citando a configuração atual */
export function useContatoWhatsApp(): () => void {
  const { configuracao } = useSimulador();
  return useCallback(() => abrirWhatsApp(mensagemInteresse(configuracao)), [configuracao]);
}
