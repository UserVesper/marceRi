import type { ProjetoItem } from "@/types";
import { MADEIRAS_FERRERLIM } from "./materiais";

export const TIPOS_MOVEL = [
  "Cozinha Planejada",
  "Dormitório / Closet",
  "Home Office",
  "Banheiro / Lavanderia",
  "Painel / Rack de TV",
  "Mesa de Jantar",
  "Cadeira / Poltrona",
  "Peça Autoral"
];

export const MATERIAIS_SIMULADOR = MADEIRAS_FERRERLIM.map((m) => m.nome);

export const DIMENSOES = [
  "Peça avulsa (até 2 m)",
  "Ambiente médio (2 a 4 m lineares)",
  "Ambiente completo (acima de 4 m)"
];

export const ACABAMENTOS = [
  "Laca PU Fosca ou Brilho",
  "Laminado BP (Cores & Amadeirados)",
  "Lâmina Natural com Verniz",
  "Óleo & Cera (Madeira Maciça)"
];

export interface ConfiguracaoProjeto {
  tipo: string;
  madeira: string;
  dimensao: string;
  acabamento: string;
}

export const CONFIGURACAO_INICIAL: ConfiguracaoProjeto = {
  tipo: "Cozinha Planejada",
  madeira: "MDF Laqueado",
  dimensao: "Ambiente médio (2 a 4 m lineares)",
  acabamento: "Laca PU Fosca ou Brilho"
};

/** Tipologia do simulador correspondente a cada categoria do portfólio */
export const TIPO_POR_CATEGORIA: Record<ProjetoItem["categoria"], string> = {
  cozinhas: "Cozinha Planejada",
  dormitorios: "Dormitório / Closet",
  mesas: "Mesa de Jantar",
  aparadores: "Painel / Rack de TV",
  poltronas: "Cadeira / Poltrona",
  autorais: "Peça Autoral"
};

/**
 * Material do catálogo que corresponde ao material principal de um projeto.
 * Projeto em MDF casa com o MDF citado; madeira maciça casa pela primeira palavra (ex.: "Cumaru").
 */
export function materialDoProjeto(projeto: ProjetoItem): string | undefined {
  const principal = projeto.madeiraPrincipal.toLowerCase();
  const material = principal.startsWith("mdf")
    ? MADEIRAS_FERRERLIM.find(
        (m) =>
          m.nome.startsWith("MDF") &&
          principal.includes(
            m.nome
              .replace(/\s*\(.*\)/, "")
              .toLowerCase()
              .replace("mdf ", "")
          )
      )
    : MADEIRAS_FERRERLIM.find(
        (m) => !m.nome.startsWith("MDF") && principal.includes((m.nome.split(" ")[0] ?? "").toLowerCase())
      );
  return material?.nome;
}
