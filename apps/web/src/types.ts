// Modelos de conteúdo do site

export interface ProjetoItem {
  id: string;
  titulo: string;
  categoria: "cozinhas" | "banheiros";
  categoriaNome: string;
  ano?: number;
  madeiraPrincipal?: string;
  tipoEncaixe?: string;
  acabamento?: string;
  dimensoes?: string;
  descricaoCurta: string;
  descricaoCompleta: string;
  imagemCapa: string;
  fotosAdicionais: string[];
  detalheArtesanal?: string;
  destaque?: boolean;
}
