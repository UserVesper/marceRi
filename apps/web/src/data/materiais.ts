import madeiraBrutaImg from "@/assets/madeira-bruta.jpg";
import madeiraRefinadaImg from "@/assets/madeira-refinada.jpg";
import madeiraLisaImg from "@/assets/madeira-lisa.jpg";
import essenciaFreijoImg from "@/assets/essencia-freijo.jpg";
import essenciaNogueiraImg from "@/assets/essencia-nogueira.jpg";
import type { MadeiraEssencia } from "@/types";

export const MADEIRAS_FERRERLIM: MadeiraEssencia[] = [
  {
    id: "freijo",
    nome: "Freijó Brasileiro",
    nomeCientifico: "Cordia goeldiana",
    tom: "Dourado Mel com Veios Castanhos",
    dureza: "Média (Janka 1.100 lbf)",
    densidade: "650 kg/m³",
    origem: "Manejo Florestal Sustentável (DOF Pará / Mato Grosso)",
    caracteristica:
      "Veios lineares marcantes, textura suave e estabilidade dimensional incomparável. Excelente resposta a óleos minerais.",
    usoIdeal: "Aparadores, painéis ripados, mesas de centro e mesas de jantar refinadas.",
    foto: essenciaFreijoImg
  },
  {
    id: "cumaru",
    nome: "Cumaru Maciço",
    nomeCientifico: "Dipteryx odorata",
    tom: "Castanho Avermelhado Acetinado",
    dureza: "Altíssima (Janka 3.540 lbf)",
    densidade: "1.090 kg/m³",
    origem: "Manejo Florestal Certificado FSC / Ibama",
    caracteristica:
      "Densidade excepcional, extrema resistência a impactos e umidade. Exala perfume adocicado característico de cumarina.",
    usoIdeal: "Mesas de jantar de grande porte, tampos em prancha inteiriça e bancos estruturais.",
    foto: madeiraRefinadaImg
  },
  {
    id: "nogueira",
    nome: "Nogueira Nobre",
    nomeCientifico: "Juglans nigra",
    tom: "Pardo Escuro Aveludado com Nuances Chocolate",
    dureza: "Equilibrada (Janka 1.010 lbf)",
    densidade: "640 kg/m³",
    origem: "Florestas Temperadas de Manejo Controlado",
    caracteristica: "A rainha da marcenaria fina internacional. Desenhos de grã exuberantes e toque macio único.",
    usoIdeal: "Poltronas escultóricas, detalhes de marchetaria, escrivaninhas e gaveteiros nobres.",
    foto: essenciaNogueiraImg
  },
  {
    id: "peroba-rosa",
    nome: "Peroba Rosa Centenária",
    nomeCientifico: "Aspidosperma polyneuron",
    tom: "Caramelo Rústico Envelhecido com Pátina Histórica",
    dureza: "Alta (Janka 1.600 lbf)",
    densidade: "790 kg/m³",
    origem: "Demolição Sustentável (Casarões Históricos SP/PR)",
    caracteristica:
      "Totalmente imune a pragas devido ao tempo de cura secular. Cada peça carrega marcas históricas e alma irrepetível.",
    usoIdeal: "Mesas rústicas refinadas, aparadores de destaque, estantes e peças de autor.",
    foto: madeiraBrutaImg
  },
  {
    id: "mdf-bp",
    nome: "MDF BP (Laminado)",
    nomeCientifico: "Chapa MDF com laminado de baixa pressão",
    tom: "Branco, cores sólidas, padrões amadeirados e texturizados",
    dureza: "Alta resistência a riscos (superfície melamínica)",
    densidade: "≈ 700 kg/m³",
    origem: "Fabricantes nacionais com madeira de reflorestamento",
    caracteristica:
      "Ótimo custo-benefício, fácil de limpar e sem manutenção. Dezenas de cores e padrões que imitam madeira.",
    usoIdeal: "Cozinhas, guarda-roupas, closets, home office, lavanderias e interiores de armários.",
    foto: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "mdf-laqueado",
    nome: "MDF Laqueado",
    nomeCientifico: "Chapa MDF com pintura em laca PU",
    tom: "Qualquer cor, fosco, acetinado ou alto brilho",
    dureza: "Média (superfície pintada)",
    densidade: "≈ 700 kg/m³",
    origem: "MDF de reflorestamento com pintura em cabine",
    caracteristica: "Acabamento contínuo e sofisticado, permite usinar frentes com puxador cava e cantos arredondados.",
    usoIdeal: "Frentes de cozinha, painéis de TV, cabeceiras e móveis de destaque.",
    foto: "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "mdf-lamina-natural",
    nome: "MDF Lâmina Natural",
    nomeCientifico: "Chapa MDF revestida com lâmina de madeira",
    tom: "Freijó, carvalho, nogueira, cerejeira e outras",
    dureza: "Média (protegida por verniz PU)",
    densidade: "≈ 700 kg/m³",
    origem: "Lâminas de madeira certificada sobre MDF de reflorestamento",
    caracteristica: "Visual e toque de madeira de verdade com a estabilidade do MDF: portas grandes que não empenam.",
    usoIdeal: "Guarda-roupas, painéis ripados, portas altas e marcenaria de alto padrão.",
    foto: madeiraLisaImg
  },
  {
    id: "mdf-ultra",
    nome: "MDF Resistente à Umidade",
    nomeCientifico: "Chapa MDF RU (Ultra)",
    tom: "Miolo verde, revestido em BP ou laca",
    dureza: "Alta (tratamento contra umidade)",
    densidade: "≈ 750 kg/m³",
    origem: "Fabricantes nacionais com madeira de reflorestamento",
    caracteristica:
      "Recebe resinas especiais que reduzem o inchamento com água e vapor. A escolha certa para áreas molhadas.",
    usoIdeal: "Gabinetes de banheiro, caixaria sob a pia, lavanderias e áreas gourmet.",
    foto: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80"
  }
];
