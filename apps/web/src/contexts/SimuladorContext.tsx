import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  CONFIGURACAO_INICIAL,
  materialDoProjeto,
  TIPO_POR_CATEGORIA,
  type ConfiguracaoProjeto
} from "@/data/simulador";
import { abrirWhatsApp, mensagemInteresse } from "@/lib/whatsapp";
import type { ProjetoItem } from "@/types";

interface SimuladorContexto {
  configuracao: ConfiguracaoProjeto;
  alterar: (campo: keyof ConfiguracaoProjeto, valor: string) => void;
  /** "Personalizar esta peça": copia tipo e material do projeto e rola até o simulador */
  configurarComProjeto: (projeto: ProjetoItem) => void;
  /** "Configurar com este material" */
  configurarComMaterial: (nome: string) => void;
}

const Contexto = createContext<SimuladorContexto | null>(null);

function irParaSimulador() {
  document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
}

/**
 * Configuração do simulador, compartilhada porque os modais de projeto e de
 * material a preenchem e os botões de WhatsApp a citam na mensagem.
 */
export function SimuladorProvider({ children }: { children: ReactNode }) {
  const [configuracao, setConfiguracao] = useState(CONFIGURACAO_INICIAL);

  const alterar = useCallback((campo: keyof ConfiguracaoProjeto, valor: string) => {
    setConfiguracao((atual) => ({ ...atual, [campo]: valor }));
  }, []);

  const configurarComProjeto = useCallback((projeto: ProjetoItem) => {
    const madeira = materialDoProjeto(projeto);
    setConfiguracao((atual) => ({
      ...atual,
      tipo: TIPO_POR_CATEGORIA[projeto.categoria],
      madeira: madeira ?? atual.madeira
    }));
    irParaSimulador();
  }, []);

  const configurarComMaterial = useCallback((nome: string) => {
    setConfiguracao((atual) => ({ ...atual, madeira: nome }));
    irParaSimulador();
  }, []);

  const valor = useMemo(
    () => ({ configuracao, alterar, configurarComProjeto, configurarComMaterial }),
    [configuracao, alterar, configurarComProjeto, configurarComMaterial]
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
