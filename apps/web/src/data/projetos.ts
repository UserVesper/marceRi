import cozinhaMdf from "@/assets/projetos/cozinha-mdf.jpg";
import banheiroFreijo from "@/assets/projetos/banheiro-freijo.jpg";
import armarioAereo from "@/assets/projetos/armario-aereo-mdf-freijo.jpg";
import gabineteAlecrim from "@/assets/projetos/gabinete-mdf-alecrim.jpg";
import gabinete from "@/assets/projetos/gabinete.jpg";
import paneleiro from "@/assets/projetos/paneleiro-embutido.jpg";
import type { ProjetoItem } from "@/types";

export const PROJETOS_FERRERLIM: ProjetoItem[] = [
  {
    id: "cozinha-mdf",
    titulo: "Cozinha em MDF",
    categoria: "cozinhas",
    categoriaNome: "Cozinhas Planejadas",
    madeiraPrincipal: "MDF",
    descricaoCurta: "Armários aéreos brancos, gabinete em verde acinzentado e nicho amadeirado.",
    descricaoCompleta:
      "Cozinha planejada em MDF com armários aéreos brancos, gabinete inferior em verde acinzentado com gavetas e nicho aberto em tom amadeirado.",
    imagemCapa: cozinhaMdf,
    fotosAdicionais: []
  },
  {
    id: "banheiro-freijo",
    titulo: "Banheiro em Freijó",
    categoria: "banheiros",
    categoriaNome: "Banheiros",
    madeiraPrincipal: "Freijó",
    descricaoCurta: "Gabinete suspenso em freijó com gavetas, nichos e armário espelhado.",
    descricaoCompleta:
      "Marcenaria de banheiro com gabinete suspenso em freijó, gavetas, nichos abertos e armário com portas espelhadas sobre a bancada.",
    imagemCapa: banheiroFreijo,
    fotosAdicionais: []
  },
  {
    id: "armario-aereo-mdf-freijo",
    titulo: "Armário Aéreo em MDF e Freijó",
    categoria: "cozinhas",
    categoriaNome: "Cozinhas Planejadas",
    madeiraPrincipal: "MDF e Freijó",
    descricaoCurta: "Armários aéreos brancos com prateleiras internas e nicho em freijó.",
    descricaoCompleta:
      "Armário aéreo de cozinha em MDF branco, com prateleiras internas, combinado a um nicho aberto em freijó.",
    imagemCapa: armarioAereo,
    fotosAdicionais: []
  },
  {
    id: "gabinete-mdf-alecrim",
    titulo: "Gabinete em MDF Alecrim",
    categoria: "cozinhas",
    categoriaNome: "Cozinhas Planejadas",
    madeiraPrincipal: "MDF Alecrim",
    descricaoCurta: "Gavetas em MDF Alecrim com corrediças e divisórias para talheres.",
    descricaoCompleta:
      "Gabinete de pia em MDF Alecrim, com gavetas sobre corrediças metálicas e divisórias para talheres.",
    imagemCapa: gabineteAlecrim,
    fotosAdicionais: []
  },
  {
    id: "gabinete",
    titulo: "Gabinete em MDF Alecrim",
    categoria: "cozinhas",
    categoriaNome: "Cozinhas Planejadas",
    madeiraPrincipal: "MDF",
    descricaoCurta: "Gabinete de cozinha com três gavetões, portas e puxador cava.",
    descricaoCompleta:
      "Gabinete inferior de cozinha em verde acinzentado, com três gavetões, portas e puxador cava, sem ferragens aparentes.",
    imagemCapa: gabinete,
    fotosAdicionais: []
  },
  {
    id: "paneleiro-embutido",
    titulo: "Paneleiro Embutido com Portas de Correr",
    categoria: "cozinhas",
    categoriaNome: "Cozinhas Planejadas",
    descricaoCurta: "Paneleiro embutido com portas de correr e armários superiores.",
    descricaoCompleta:
      "Paneleiro embutido em vão de parede, com duas portas de correr e quatro portas de abrir no maleiro superior.",
    imagemCapa: paneleiro,
    fotosAdicionais: []
  }
];

/** Pílulas de filtro do portfólio ("todas" mostra tudo) */
export const CATEGORIAS_PROJETO: { id: "todas" | ProjetoItem["categoria"]; label: string }[] = [
  { id: "todas", label: "Todos" },
  { id: "cozinhas", label: "Cozinhas" },
  { id: "banheiros", label: "Banheiros" }
];
