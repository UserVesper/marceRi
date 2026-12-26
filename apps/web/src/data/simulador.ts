import type { ProjetoItem } from "@/types";

export const TIPOS_MOVEL = [
  "Cozinha Planejada",
  "Dormitório / Closet",
  "Home Office",
  "Banheiro / Lavanderia",
  "Painel / Rack de TV",
  "Mesa de Jantar",
  "Peça Autoral"
];

export const DIMENSOES = [
  "Peça avulsa (até 2 m)",
  "Ambiente médio (2 a 4 m lineares)",
  "Ambiente completo (acima de 4 m)"
];

export interface ConfiguracaoProjeto {
  tipo: string;
  dimensao: string;
}

export const CONFIGURACAO_INICIAL: ConfiguracaoProjeto = {
  tipo: "Cozinha Planejada",
  dimensao: "Ambiente médio (2 a 4 m lineares)"
};

/** Tipologia do simulador correspondente a cada categoria do portfólio */
export const TIPO_POR_CATEGORIA: Record<ProjetoItem["categoria"], string> = {
  cozinhas: "Cozinha Planejada",
  banheiros: "Banheiro / Lavanderia"
};
