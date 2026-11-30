// Modelos de conteúdo do site

export interface ProjetoItem {
  id: string;
  titulo: string;
  categoria: "cozinhas" | "dormitorios" | "mesas" | "aparadores" | "poltronas" | "autorais";
  categoriaNome: string;
  ano: number;
  madeiraPrincipal: string;
  tipoEncaixe: string;
  acabamento: string;
  dimensoes: string;
  tempoProducao: string;
  descricaoCurta: string;
  descricaoCompleta: string;
  imagemCapa: string;
  fotosAdicionais: string[];
  detalheArtesanal: string;
  destaque?: boolean;
}

export interface MadeiraEssencia {
  id: string;
  nome: string;
  nomeCientifico: string;
  tom: string;
  dureza: string;
  densidade: string;
  origem: string;
  caracteristica: string;
  usoIdeal: string;
  foto: string;
}

export interface Depoimento {
  autor: string;
  local: string;
  texto: string;
  projeto: string;
}
