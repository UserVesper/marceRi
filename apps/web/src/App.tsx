import React, { useState, useEffect, useId, useMemo, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useScroll
} from "motion/react";
import {
  AjusteFino,
  BlocoConstrucao,
  CaixaDesenhada,
  COREOGRAFIA,
  CopiarColar,
  EntradaTradicional,
  Palco,
  PinturaCard,
  ProvedorConstrucao,
  RedimensionarPainel,
  SoltarNaGrade,
  Surgir,
  TituloDigitado,
  useColunas,
  useMedia
} from "./construcao";
import madeiraBrutaImg from "./assets/madeira-bruta.jpg";
import madeiraRefinadaImg from "./assets/madeira-refinada.jpg";
import madeiraLisaImg from "./assets/madeira-lisa.jpg";
import essenciaFreijoImg from "./assets/essencia-freijo.jpg";
import essenciaNogueiraImg from "./assets/essencia-nogueira.jpg";

// Curvas e molas compartilhadas
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SPRING_SNAPPY = { type: "spring" as const, stiffness: 450, damping: 32 };
const SPRING_MODAL = { type: "spring" as const, duration: 0.35, bounce: 0.1 };

// Tipos e modelos de dados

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

// Configurações de contato do ateliê
export const CONTATO_ATELIE = {
  telefone: "(11) 94071-0139",
  email: "contato@ferrerlim.com.br",
  cidade: "São Paulo — SP (Visitas sob agendamento prévio)",
  get whatsappLink(): string {
    const digitos = this.telefone.replace(/\D/g, "");
    return digitos.startsWith("55") ? digitos : `55${digitos}`;
  }
};

// Hook: detecta se o dispositivo suporta hover real (pointer fine)
function useCanHover(): boolean {
  return useMedia("(hover: hover) and (pointer: fine)");
}

// Dados do ateliê

const PROJETOS_FERRERLIM: ProjetoItem[] = [
  {
    id: "cozinha-planejada-grafite",
    titulo: "Cozinha Planejada Grafite",
    categoria: "cozinhas",
    categoriaNome: "Cozinhas Planejadas",
    ano: 2026,
    madeiraPrincipal: "MDF Laqueado Fosco & MDF Ultra Resistente à Umidade",
    tipoEncaixe: "Corte CNC, Cavilhas & Minifix Ocultos",
    acabamento: "Laca PU Fosca Grafite com Bordas em Fita de 2 mm",
    dimensoes: "Ambiente em L com 6,2 m lineares",
    tempoProducao: "5 semanas entre projeto 3D, produção e montagem",
    descricaoCurta: "Armários em MDF laqueado grafite, nichos com prateleiras abertas e caixaria em MDF resistente à umidade na área da pia.",
    descricaoCompleta: "Projetada a partir de medição técnica no local e apresentação em 3D antes da produção. A caixaria sob a pia usa MDF resistente à umidade, as frentes recebem laca PU fosca aplicada em cabine e todas as bordas são seladas com fita de 2 mm. Dobradiças e corrediças com amortecimento garantem fechamento suave por muitos anos de uso diário.",
    imagemCapa: "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80"
    ],
    detalheArtesanal: "Frentes usinadas com puxador cava integrado, sem ferragens aparentes.",
    destaque: true
  },
  {
    id: "guarda-roupa-lamina-freijo",
    titulo: "Guarda-Roupa em Lâmina de Freijó",
    categoria: "dormitorios",
    categoriaNome: "Dormitórios & Closets",
    ano: 2026,
    madeiraPrincipal: "MDF com Lâmina Natural de Freijó",
    tipoEncaixe: "Caixaria em MDF 18 mm com Fundo Encaixado",
    acabamento: "Verniz PU Acetinado sobre Lâmina Natural",
    dimensoes: "280 × 60 × 260 cm (portas de abrir)",
    tempoProducao: "4 semanas entre projeto 3D, produção e montagem",
    descricaoCurta: "Portas altas em MDF revestido com lâmina natural de freijó, veios casados de ponta a ponta e interior com gaveteiro e cabideiros.",
    descricaoCompleta: "Une o visual da madeira natural à estabilidade do MDF: as portas de 2,6 m não empenam e mantêm os veios contínuos entre as folhas. O interior foi projetado para a rotina do cliente, com gaveteiro, maleiro, sapateira e iluminação em LED acionada pela abertura das portas.",
    imagemCapa: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [],
    detalheArtesanal: "Lâminas selecionadas em sequência para que os veios continuem de uma porta para a outra.",
    destaque: true
  },
  {
    id: "dormitorio-casal-off-white",
    titulo: "Dormitório Casal Off-White",
    categoria: "dormitorios",
    categoriaNome: "Dormitórios & Closets",
    ano: 2025,
    madeiraPrincipal: "MDF BP Off-White Texturizado",
    tipoEncaixe: "Montagem com Minifix & Cavilhas",
    acabamento: "Laminado de Baixa Pressão Texturizado",
    dimensoes: "Cabeceira 320 cm com criados integrados",
    tempoProducao: "3 semanas entre projeto 3D, produção e montagem",
    descricaoCurta: "Cabeceira painelada com criados-mudos suspensos e iluminação indireta, tudo em MDF BP de alta resistência a riscos.",
    descricaoCompleta: "Uma solução completa e de ótimo custo-benefício: o MDF BP texturizado é resistente a riscos e manchas e dispensa manutenção. A cabeceira painelada integra os criados-mudos suspensos, tomadas, carregadores USB e fita de LED com acionamento por toque.",
    imagemCapa: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80"
    ],
    detalheArtesanal: "Cortes em CNC com precisão de décimos de milímetro e bordas coladas a quente.",
    destaque: false
  },
  {
    id: "mesa-cumaru-raiz",
    titulo: "Mesa de Jantar Cumaru Raiz",
    categoria: "mesas",
    categoriaNome: "Mesas de Jantar",
    ano: 2026,
    madeiraPrincipal: "Cumaru Maciço Certificado DOF",
    tipoEncaixe: "Gravata Borboleta em Roxinho & Respigado Cego",
    acabamento: "Óleo Mineral Puro e Cera de Abelha Bruta",
    dimensoes: "280 × 110 × 76 cm (10 a 12 lugares)",
    tempoProducao: "6 semanas de marcenaria",
    descricaoCurta: "Prancha única com bordas orgânicas preservadas, marchetaria em gravatas borboleta e pés estruturais respigados à mão.",
    descricaoCompleta: "Confeccionada a partir de uma prancha inteiriça de Cumaru com secagem natural em estufa controlada por 24 meses. As aberturas orgânicas da tora foram estabilizadas com gravatas borboleta executadas em Roxinho maciço, criando um contraste visual nobre. A fixação da base à prancha é feita através de chavetas de expansão que respeitam a respiração natural da madeira ao longo das estações.",
    imagemCapa: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80"
    ],
    detalheArtesanal: "Encaixe respigado duplo ajustado à grosa manual, dispensando parafusos aparentes.",
    destaque: true
  },
  {
    id: "aparador-brisa-freijo",
    titulo: "Aparador Brisa em Freijó",
    categoria: "aparadores",
    categoriaNome: "Aparadores & Racks",
    ano: 2025,
    madeiraPrincipal: "Freijó Natural & Palhinha Sextavada",
    tipoEncaixe: "Meia-Madeira Chanfrada & Cavilhas Ocultas",
    acabamento: "Seladora Natural Fosca Acetinada",
    dimensoes: "210 × 48 × 78 cm",
    tempoProducao: "4 semanas de marcenaria",
    descricaoCurta: "Frentes com ripas chanfradas à plaina e portas corrediças tramadas em palha natural sextavada sobre trilho de madeira.",
    descricaoCompleta: "Homenagem ao melhor do modernismo brasileiro dos anos 1950 e 1960. O freijó claro recebe tratamento com seladora ecológica de baixo impacto que mantém a tonalidade mel dourada. O fechamento em palhinha indiana sextavada garante a ventilação passiva para equipamentos eletrônicos ou acervos sem comprometer a estética delicada.",
    imagemCapa: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=80"
    ],
    detalheArtesanal: "Puxadores escavados na própria tora de Freijó com acabamento aveludado ao toque.",
    destaque: true
  },
  {
    id: "poltrona-enseada-nogueira",
    titulo: "Poltrona Enseada em Nogueira",
    categoria: "poltronas",
    categoriaNome: "Cadeiras & Poltronas",
    ano: 2025,
    madeiraPrincipal: "Nogueira Nobre & Couro Sola Bovino",
    tipoEncaixe: "Encaixes Mortise-and-Tenon Esculpidos",
    acabamento: "Polimento Manual com Óleo de Tungue Puro",
    dimensoes: "84 × 78 × 73 cm",
    tempoProducao: "5 semanas de marcenaria",
    descricaoCurta: "Estrutura curva esculpida à mão em nogueira maciça, com assento anatômico suspenso em couro de curtimento vegetal.",
    descricaoCompleta: "Cada braço e travessa desta poltrona nasce de blocos maciços desbastados manualmente com goivas e plainas japonesas Kanna. O couro soleta legítimo de 3.5mm é costurado com pesponto náutico manual e ganha pátina natural com o uso, moldando-se com perfeição ao corpo com o passar das décadas.",
    imagemCapa: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80"
    ],
    detalheArtesanal: "Curvatura ergonômica lombar calculada para conforto prolongado sem necessidade de espuma sintética.",
    destaque: true
  },
  {
    id: "rack-flutuante-carvalho",
    titulo: "Rack Flutuante Carvalho Real",
    categoria: "aparadores",
    categoriaNome: "Aparadores & Racks",
    ano: 2026,
    madeiraPrincipal: "Carvalho Americano Maciço",
    tipoEncaixe: "Cauda-de-Andorinha Manual & Cunha Francesa",
    acabamento: "Cera Microcristalina Atóxica",
    dimensoes: "240 × 44 × 42 cm",
    tempoProducao: "4 semanas de marcenaria",
    descricaoCurta: "Sistema de fixação invisível por cunha francesa com gavetas frontais em junta rabo-de-andorinha aparente.",
    descricaoCompleta: "Projetado para interiores contemporâneos de arquitetura limpa. A estrutura flutuante é ancorada com precisão milimétrica através de barramento chanfrado maciço. As gavetas internas deslizam sobre corrediças ocultas com amortecimento de fechamento suave, unindo a precisão da mecânica moderna ao primor da marcenaria clássica.",
    imagemCapa: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [],
    detalheArtesanal: "Encaixe cauda-de-andorinha com corte de 1:8 executado inteiramente à serra japonesa Dozuki.",
    destaque: false
  },
  {
    id: "mesa-centro-peroba-demolicao",
    titulo: "Mesa de Centro Tora Demolição",
    categoria: "autorais",
    categoriaNome: "Peças de Autor",
    ano: 2024,
    madeiraPrincipal: "Peroba Rosa Centenária Recuperada",
    tipoEncaixe: "Cavilhas de Roxinho e Resina Natural",
    acabamento: "Cera Orgânica com Extrato de Própolis",
    dimensoes: "135 × 85 × 36 cm",
    tempoProducao: "3 semanas de restauração e marcenaria",
    descricaoCurta: "Vigas resgatadas de antigo casarão cafeeiro com marcas históricas de serra fita e pátina de mais de um século preservadas.",
    descricaoCompleta: "Um tributo à arquitetura e à história florestal brasileira. As vigas centenárias são higienizadas, estabilizadas e planificadas sem apagar os orifícios e fendas que testemunham o passado da peça. O toque é sedoso e o aroma sutil de própolis protege as fibras permanentemente.",
    imagemCapa: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [],
    detalheArtesanal: "Preservação da textura de serra fita original de 1910 contrastada com cantos suavemente bisotados.",
    destaque: false
  },
  {
    id: "banco-anatomico-tauari",
    titulo: "Banco Escultórico Tauari",
    categoria: "poltronas",
    categoriaNome: "Cadeiras & Poltronas",
    ano: 2025,
    madeiraPrincipal: "Tauari Claro Selecionado",
    tipoEncaixe: "Respigado Oculto e Alma Interna de Nogueira",
    acabamento: "Óleo Escandinavo Natural Puro",
    dimensoes: "160 × 40 × 45 cm",
    tempoProducao: "3 semanas de marcenaria",
    descricaoCurta: "Assento côncavo anatômico esculpido à mão em bloco contínuo, proporcionando leveza visual e conforto acústico.",
    descricaoCompleta: "Ideal para halls de entrada, galerias e pés de cama. A curvatura do assento foi desenvolvida após estudos ergonômicos minuciosos para dispensar estofamentos sintéticos, mantendo o usuário conectado diretamente à textura da madeira viva.",
    imagemCapa: "https://images.unsplash.com/photo-1506898667547-42e22a46e125?auto=format&fit=crop&w=1600&q=85",
    fotosAdicionais: [],
    detalheArtesanal: "Concavidade modelada com plaina côncava (Scorp) e lixamento progressivo até grão 1200.",
    destaque: false
  }
];

const MADEIRAS_FERRERLIM: MadeiraEssencia[] = [
  {
    id: "freijo",
    nome: "Freijó Brasileiro",
    nomeCientifico: "Cordia goeldiana",
    tom: "Dourado Mel com Veios Castanhos",
    dureza: "Média (Janka 1.100 lbf)",
    densidade: "650 kg/m³",
    origem: "Manejo Florestal Sustentável (DOF Pará / Mato Grosso)",
    caracteristica: "Veios lineares marcantes, textura suave e estabilidade dimensional incomparável. Excelente resposta a óleos minerais.",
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
    caracteristica: "Densidade excepcional, extrema resistência a impactos e umidade. Exala perfume adocicado característico de cumarina.",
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
    caracteristica: "Totalmente imune a pragas devido ao tempo de cura secular. Cada peça carrega marcas históricas e alma irrepetível.",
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
    caracteristica: "Ótimo custo-benefício, fácil de limpar e sem manutenção. Dezenas de cores e padrões que imitam madeira.",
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
    caracteristica: "Recebe resinas especiais que reduzem o inchamento com água e vapor. A escolha certa para áreas molhadas.",
    usoIdeal: "Gabinetes de banheiro, caixaria sob a pia, lavanderias e áreas gourmet.",
    foto: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80"
  }
];

const DEPOIMENTOS_CLIENTES = [
  {
    autor: "Camila & Roberto Schuller",
    local: "Jardins, São Paulo",
    texto: "A mesa em Cumaru com bordas orgânicas se tornou o ponto central da nossa casa. A perfeição dos encaixes e a sedosidade do acabamento mostram que a Ferrerlim trata a madeira como arte, não como móvel comum.",
    projeto: "Mesa de Jantar Cumaru Raiz"
  },
  {
    autor: "Arq. Marcelo Fonseca",
    local: "Studio Fonseca Arquitetura",
    texto: "Especifico o ateliê Ferrerlim em residências de altíssimo padrão com total tranquilidade. Eles entendem de tolerância milimétrica, estabilidade da madeira e estética apurada. Um nível de acabamento raro no Brasil.",
    projeto: "Aparadores e Racks sob medida"
  },
  {
    autor: "Helena Bittencourt",
    local: "Alto de Pinheiros, São Paulo",
    texto: "A poltrona em Nogueira com couro soleta é uma verdadeira escultura viva. É fascinante ver a ausência de parafusos aparentes e como a ergonomia acolhe sem precisar de almofadas artificiais.",
    projeto: "Poltrona Enseada em Nogueira"
  }
];

// Ícones vetoriais

function LogoFerrerlim({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#1b1815" stroke="rgba(217, 119, 6, 0.3)" strokeWidth="1.2" />
      <path d="M10 11H26" stroke="#f5f1eb" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 18H21" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 25H17" stroke="#f5f1eb" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="26" cy="25" r="2.2" fill="#d97706" />
    </svg>
  );
}

function IconCheck({ className = "w-4 h-4", draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {draw ? (
        <motion.path
          d="M4 10l4 4L16 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
        />
      ) : (
        <path d="M4 10l4 4L16 6" />
      )}
    </svg>
  );
}

function IconClose({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

function IconArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function IconWhatsApp({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function IconShield({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

// Componente para entradas únicas com scroll (whileInView)
function FadeInSection({
  children,
  className = "",
  delay = 0,
  reduced = false
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  reduced?: boolean;
}) {
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Card de Essência com micro-inclinação 3D e brilho especular sob ponteiro fino
function MadeiraCard({
  mad,
  canHover,
  reduced,
  onSelect
}: {
  mad: MadeiraEssencia;
  canHover: boolean;
  reduced: boolean;
  onSelect: (mad: MadeiraEssencia) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerActive = canHover && !reduced;

  const targetRx = useMotionValue(0);
  const targetRy = useMotionValue(0);
  const rotX = useSpring(targetRx, { stiffness: 320, damping: 28 });
  const rotY = useSpring(targetRy, { stiffness: 320, damping: 28 });

  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);
  const sheenBackground = useMotionTemplate`radial-gradient(240px circle at ${sheenX}% ${sheenY}%, rgba(251, 191, 36, 0.10), transparent 70%)`;

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!pointerActive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    targetRx.set((py - 0.5) * -5);
    targetRy.set((px - 0.5) * 5);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
    sheenOpacity.set(1);
  }, [pointerActive, targetRx, targetRy, sheenX, sheenY, sheenOpacity]);

  const handleMouseLeave = useCallback(() => {
    targetRx.set(0);
    targetRy.set(0);
    sheenOpacity.set(0);
  }, [targetRx, targetRy, sheenOpacity]);

  return (
    <motion.div
      ref={cardRef}
      whileTap={{ scale: 0.985 }}
      transition={SPRING_SNAPPY}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(mad)}
      style={pointerActive ? { rotateX: rotX, rotateY: rotY, transformPerspective: 900 } : undefined}
      className="group relative cursor-pointer bg-[#14120f]/80 rounded-2xl overflow-hidden border border-white/[0.08] hover:border-amber-500/40 transition-[border-color] duration-200 p-5 flex flex-col justify-between"
    >
      {pointerActive && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{ background: sheenBackground, opacity: sheenOpacity }}
        />
      )}

      <div className="relative z-0">
        <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-stone-950">
          <img
            src={mad.foto}
            alt={mad.nome}
            loading="lazy"
            className="w-full h-full object-cover hover-card-zoom transition-transform duration-350 ease-out will-change-transform"
          />
        </div>
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-serif font-bold text-lg text-stone-100 group-hover:text-amber-400 transition-colors duration-200">
            {mad.nome}
          </h3>
          <span className="text-[10px] font-mono text-amber-400">
            {mad.densidade}
          </span>
        </div>
        <span className="text-xs font-mono text-stone-400 italic block">
          {mad.nomeCientifico}
        </span>
        <p className="text-xs text-stone-300 mt-2.5 leading-relaxed line-clamp-3">
          {mad.caracteristica}
        </p>
      </div>

      <div className="relative z-0 pt-4 border-t border-white/[0.06] mt-4 flex items-center justify-between">
        <span className="text-[10px] font-mono text-stone-400 uppercase">
          Dureza: {mad.dureza.split("(")[0]}
        </span>
        <span className="text-xs text-amber-400 font-medium flex items-center gap-1">
          Ver detalhes <span className="transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
        </span>
      </div>
    </motion.div>
  );
}

// Efeito reveal no Hero: madeira bruta revela madeira lisa (lixada) sob o cursor
const REVEAL_RADIUS_PX = 56;

function RefinedWoodLayer() {
  return (
    <img
      src={madeiraLisaImg}
      alt="Superfície de madeira nobre lixada e polida, lisa e uniforme"
      className="absolute inset-0 w-full h-full object-cover"
      draggable={false}
    />
  );
}

function HeroRevealImage({ canHover, reduced }: { canHover: boolean; reduced: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [tapRevealed, setTapRevealed] = useState(false);
  const [tapOrigin, setTapOrigin] = useState({ x: 50, y: 50 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const useSpotlight = canHover && !reduced;

  // Desenha a madeira bruta no canvas (equivalente a object-cover); o cursor "apaga" e o apagado permanece
  useEffect(() => {
    if (!useSpotlight) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const img = new Image();
    img.src = madeiraBrutaImg;

    const paint = () => {
      if (!img.complete || !img.naturalWidth) return;
      const { width, height } = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
    };

    img.onload = paint;
    paint();
    // Redimensionar repinta (e reinicia o reveal) para não distorcer a imagem
    const ro = new ResizeObserver(paint);
    ro.observe(container);
    return () => ro.disconnect();
  }, [useSpotlight]);

  const eraseAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const last = lastPointRef.current ?? { x, y };
    ctx.globalCompositeOperation = "destination-out";
    // Traço contínuo entre os pontos para não deixar falhas em movimentos rápidos
    ctx.lineCap = "round";
    ctx.lineWidth = REVEAL_RADIUS_PX * 2;
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    lastPointRef.current = { x, y };
  }, []);

  const handlePointerEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!useSpotlight) return;
    lastPointRef.current = null;
    eraseAt(e.clientX, e.clientY);
    setIsHovering(true);
  }, [useSpotlight, eraseAt]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!useSpotlight) return;
    eraseAt(e.clientX, e.clientY);
  }, [useSpotlight, eraseAt]);

  const handlePointerLeave = useCallback(() => {
    lastPointRef.current = null;
  }, []);

  const toggleTap = useCallback((clientX?: number, clientY?: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && clientX !== undefined && clientY !== undefined) {
      setTapOrigin({
        x: ((clientX - rect.left) / rect.width) * 100,
        y: ((clientY - rect.top) / rect.height) * 100
      });
    }
    setTapRevealed((v) => !v);
  }, []);

  // Toque: madeira bruta "se recolhe" em círculo a partir do ponto tocado (clip-path, GPU)
  const tapLayerStyle: React.CSSProperties = reduced
    ? { opacity: tapRevealed ? 0 : 1, transition: "opacity 300ms ease" }
    : {
      clipPath: `circle(${tapRevealed ? "0%" : "150%"} at ${tapOrigin.x}% ${tapOrigin.y}%)`,
      transition: "clip-path 700ms var(--ease-out)"
    };

  const revealed = useSpotlight ? isHovering : tapRevealed;

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={!useSpotlight ? (e) => toggleTap(e.clientX, e.clientY) : undefined}
      className={`relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/[0.1] shadow-2xl shadow-black/80 select-none ${useSpotlight ? "cursor-default" : "cursor-pointer"
        }`}
    >
      <RefinedWoodLayer />

      {/* Camada superior: madeira bruta; no desktop é um canvas que o cursor vai apagando */}
      {useSpotlight ? (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Prancha de madeira bruta natural antes do beneficiamento manual"
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <div className="absolute inset-0" style={tapLayerStyle}>
          <img
            src={madeiraBrutaImg}
            alt="Prancha de madeira bruta natural antes do beneficiamento manual"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      )}

      {/* Gradiente inferior para legibilidade */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a] via-transparent to-transparent opacity-80 pointer-events-none" />

      {/* Orientação de interação discreta */}
      {useSpotlight ? (
        <div
          className={`absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono bg-[#0d0c0a]/80 backdrop-blur-md text-amber-300 border border-amber-500/25 pointer-events-none transition-[opacity,transform] duration-300 ease-[var(--ease-out)] ${isHovering ? "opacity-0 -translate-y-1" : "opacity-100 translate-y-0"
            }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          Madeira bruta &bull; Passe o cursor para revelar o acabamento
        </div>
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleTap();
          }}
          className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] font-mono bg-[#0d0c0a]/85 backdrop-blur-md text-amber-300 border border-amber-500/30 active:scale-[0.97] transition-transform duration-150"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          {tapRevealed ? "Ver madeira bruta" : "Toque para revelar acabamento"}
        </button>
      )}

      {/* Tag Flutuante do Ateliê */}
      <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#161411]/88 backdrop-blur-md border border-white/[0.1] shadow-xl pointer-events-none">
        <div className="flex items-center justify-between mb-1">
          <span className="relative h-4 flex-1 overflow-hidden text-[10px] font-mono uppercase tracking-widest text-amber-400 font-semibold">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={revealed ? "ref" : "bruta"}
                className="absolute left-0 top-0"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(2px)" }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              >
                {revealed ? "Acabamento Acetinado" : "Matéria-Prima Bruta"}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="text-[10px] font-mono text-stone-400">DOF 2026</span>
        </div>
        <p className="font-serif font-bold text-stone-100 text-base">
          Da Tora ao Móvel de Autor
        </p>
        <p className="text-xs text-stone-400 mt-1">
          Plaina manual &bull; Óleo de tungue &bull; Cera de abelha pura
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>("todas");
  const [projetoSelecionado, setProjetoSelecionado] = useState<ProjetoItem | null>(null);
  const [fotoModalAtiva, setFotoModalAtiva] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuMobile, setMenuMobile] = useState(false);
  const [madeiraDetalhe, setMadeiraDetalhe] = useState<MadeiraEssencia | null>(null);

  // Estados do Simulador de Projeto Sob Medida
  const [simTipo, setSimTipo] = useState<string>("Cozinha Planejada");
  const [simMadeira, setSimMadeira] = useState<string>("MDF Laqueado");
  const [simDimensao, setSimDimensao] = useState<string>("Ambiente médio (2 a 4 m lineares)");
  const [simAcabamento, setSimAcabamento] = useState<string>("Laca PU Fosca ou Brilho");

  // Estados do Formulário de Contato / Orçamento
  const [formNome, setFormNome] = useState("");
  const [formTelefone, setFormTelefone] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMensagem, setFormMensagem] = useState("");
  const [formEnviado, setFormEnviado] = useState(false);

  const formId = useId();
  const canHover = useCanHover();
  const prefersReduced = useReducedMotion();
  const reduced = !!prefersReduced;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });
  const progressTransform = useMotionTemplate`scaleX(${reduced ? scrollYProgress : smoothProgress})`;

  // Variantes coreografadas por hierarquia (Lead, Support, Decoration)
  const heroTitleVariants = useMemo(() => ({
    hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 }
  }), [reduced]);

  const heroSubtitleVariants = useMemo(() => ({
    hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  }), [reduced]);

  const heroCtaVariants = useMemo(() => ({
    hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 }
  }), [reduced]);

  const heroImageVariants = useMemo(() => ({
    hidden: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 },
    visible: { opacity: 1, scale: 1 }
  }), [reduced]);

  // Scroll detection para o header de vidro fosco
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bloqueio de scroll ao abrir modal
  useEffect(() => {
    if (projetoSelecionado || madeiraDetalhe || menuMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [projetoSelecionado, madeiraDetalhe, menuMobile]);

  // Fechamento com a tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProjetoSelecionado(null);
        setMadeiraDetalhe(null);
        setMenuMobile(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Abre o modal já com a capa como foto ativa
  const abrirProjeto = (projeto: ProjetoItem) => {
    setFotoModalAtiva(projeto.imagemCapa);
    setProjetoSelecionado(projeto);
  };

  // Colunas reais das grades (mesmos breakpoints do JSX), usadas pela coreografia
  const colunasProjetos = useColunas(
    { query: "(min-width: 768px)", colunas: 2 },
    { query: "(min-width: 1024px)", colunas: 3 }
  );
  const colunasMateriais = useColunas(
    { query: "(min-width: 640px)", colunas: 2 },
    { query: "(min-width: 1024px)", colunas: 4 }
  );

  // Filtragem de projetos
  const projetosFiltrados = PROJETOS_FERRERLIM.filter((p) =>
    categoriaAtiva === "todas" ? true : p.categoria === categoriaAtiva
  );

  // Abertura do WhatsApp estruturada
  const handleWhatsApp = (detalhesTexto?: string) => {
    const textoPadrao =
      detalhesTexto ||
      `Olá, Ateliê Ferrerlim! Gostaria de conversar sobre um projeto sob medida de ${simTipo} em ${simMadeira} (${simDimensao}).`;
    const url = `https://wa.me/${CONTATO_ATELIE.whatsappLink}?text=${encodeURIComponent(textoPadrao)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEnviarOrcamento = (e: React.FormEvent) => {
    e.preventDefault();
    setFormEnviado(true);
  };

  const preencherComProjeto = (projeto: ProjetoItem) => {
    const tipoPorCategoria: Record<ProjetoItem["categoria"], string> = {
      cozinhas: "Cozinha Planejada",
      dormitorios: "Dormitório / Closet",
      mesas: "Mesa de Jantar",
      aparadores: "Painel / Rack de TV",
      poltronas: "Cadeira / Poltrona",
      autorais: "Peça Autoral"
    };
    setSimTipo(tipoPorCategoria[projeto.categoria]);
    const principal = projeto.madeiraPrincipal.toLowerCase();
    // Projeto em MDF casa com o material MDF citado; madeira maciça casa pela primeira palavra (ex.: "Cumaru")
    const material = principal.startsWith("mdf")
      ? MADEIRAS_FERRERLIM.find((m) => m.nome.startsWith("MDF") && principal.includes(m.nome.replace(/\s*\(.*\)/, "").toLowerCase().replace("mdf ", "")))
      : MADEIRAS_FERRERLIM.find((m) => !m.nome.startsWith("MDF") && principal.includes((m.nome.split(" ")[0] ?? "").toLowerCase()));
    if (material) setSimMadeira(material.nome);
    setProjetoSelecionado(null);
    const element = document.getElementById("simulador");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  // Hover condicional para dispositivos com ponteiro fino
  const hoverScale = canHover && !reduced ? { scale: 1.02 } : undefined;

  return (
    <ProvedorConstrucao>
    <div className="min-h-dvh bg-[#0d0c0a] text-[#f5f1eb] font-sans antialiased selection:bg-amber-600/30 selection:text-amber-200">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full z-40 py-4 border-b transition-[background-color,border-color,box-shadow] duration-250 ease-out ${scrolled
          ? "bg-[#0d0c0a]/85 backdrop-blur-xl border-white/[0.07] shadow-2xl shadow-black/40"
          : "bg-transparent border-transparent"
          }`}
      >
        {/* Indicador sutil de leitura no topo (GPU scaleX) */}
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/80 via-amber-400 to-amber-500/60 origin-left pointer-events-none"
          style={{ transform: progressTransform }}
        />

        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Marca / Logotipo com Microinteração */}
          <a
            href="#inicio"
            className="group flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl"
            aria-label="Ferrerlim Móveis Planejados e Sob Medida"
          >
            <motion.div
              whileHover={canHover && !reduced ? { rotate: 6 } : undefined}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_SNAPPY}
            >
              <LogoFerrerlim className="w-9 h-9" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-stone-100 group-hover:text-amber-400 transition-colors duration-150">
                FERRERLIM
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-stone-400 -mt-0.5">
                Móveis Planejados & Sob Medida
              </span>
            </div>
          </a>

          {/* Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {[
              { href: "#obras", label: "Projetos" },
              { href: "#oficio", label: "O Ofício" },
              { href: "#madeiras", label: "Materiais" },
              { href: "#simulador", label: "Simulador" },
              { href: "#depoimentos", label: "Clientes" }
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group/nav relative text-stone-300 hover:text-amber-400 transition-colors duration-150 font-medium py-1"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-0.5 h-px bg-amber-400/80 origin-left scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-200 ease-[var(--ease-out)]"
                />
              </a>
            ))}

            <motion.a
              href="#simulador"
              whileHover={canHover && !reduced ? { scale: 1.03 } : undefined}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-full shadow-lg shadow-amber-500/20 active:shadow-none transition-[background,box-shadow] duration-150"
            >
              Pedir Orçamento
            </motion.a>
          </nav>

          {/* Botão Mobile Hamburger (44x44px touch target) */}
          <button
            onClick={() => setMenuMobile(!menuMobile)}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-stone-300 hover:text-white hover:bg-stone-800/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            aria-label={menuMobile ? "Fechar navegação" : "Abrir navegação"}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`h-0.5 w-full bg-current transform transition-transform duration-200 ease-out ${menuMobile ? "rotate-45 translate-y-1.5" : ""
                  }`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-opacity duration-200 ${menuMobile ? "opacity-0" : ""
                  }`}
              />
              <span
                className={`h-0.5 w-full bg-current transform transition-transform duration-200 ease-out ${menuMobile ? "-rotate-45 -translate-y-1.5" : ""
                  }`}
              />
            </div>
          </button>
        </div>

        {/* Menu Mobile Drawer */}
        <AnimatePresence>
          {menuMobile && (
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="md:hidden bg-[#110f0d]/95 backdrop-blur-xl border-b border-stone-800/80 px-6 py-6"
            >
              <div className="flex flex-col gap-4 text-base font-serif">
                {[
                  { href: "#obras", label: "Projetos Realizados" },
                  { href: "#oficio", label: "Como Trabalhamos" },
                  { href: "#madeiras", label: "MDF & Madeiras" },
                  { href: "#simulador", label: "Simulador de Projeto Sob Medida" },
                  { href: "#depoimentos", label: "Arquitetos & Colecionadores" }
                ].map((item, i) => (
                  <motion.a
                    key={item.href}
                    onClick={() => setMenuMobile(false)}
                    href={item.href}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: reduced ? 0 : 0.04 + i * 0.035, ease: EASE_OUT }}
                    className="text-stone-300 hover:text-amber-400 py-1 transition-colors"
                  >
                    {item.label}
                  </motion.a>
                ))}
                <div className="pt-3 border-t border-stone-800/80 flex flex-col gap-3">
                  <a
                    onClick={() => setMenuMobile(false)}
                    href="#simulador"
                    className="w-full text-center py-3 rounded-xl bg-amber-500 text-stone-950 font-sans font-bold text-sm tracking-wide active:scale-[0.98] transition-transform duration-150"
                  >
                    Iniciar Projeto Sob Medida &rarr;
                  </a>
                  <button
                    onClick={() => {
                      setMenuMobile(false);
                      handleWhatsApp();
                    }}
                    className="w-full py-3 rounded-xl bg-stone-900 border border-stone-700/80 text-emerald-400 font-sans text-xs font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform duration-150"
                  >
                    <IconWhatsApp className="w-4 h-4" />
                    Atendimento Direto no WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero com entrada coreografada por hierarquia */}
      <section
        id="inicio"
        className="relative min-h-svh flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden"
      >
        {/* Glow sutil orgânico */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-amber-600/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Coluna de Texto */}
          <div className="lg:col-span-7 space-y-7">
            {/* Badge (Decoration): apenas fade junto com o título */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/25"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 opacity-80" aria-hidden="true" />
              <span>Móveis Planejados &bull; MDF & Madeira Maciça</span>
            </motion.div>

            {/* Título (Lead): conduz o movimento */}
            <motion.h1
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-50 leading-[1.14] tracking-[-0.03em]"
            >
              Móveis sob medida para cada ambiente. Feitos para{" "}
              <span className="relative inline-block font-serif italic font-normal">
                <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                  atravessar gerações.
                </span>
                <span
                  className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-amber-500/0 via-amber-400/80 to-amber-500/0"
                  aria-hidden="true"
                />
              </span>
            </motion.h1>

            {/* Descrição (Support): deslocamento menor em onda */}
            <motion.p
              variants={heroSubtitleVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.48, delay: reduced ? 0 : 0.07, ease: EASE_OUT }}
              className="text-base sm:text-lg text-stone-300 max-w-xl leading-relaxed font-light"
            >
              No ateliê <strong className="text-stone-100 font-semibold">Ferrerlim</strong>, fazemos cozinhas, dormitórios,
              closets, home office, banheiros e peças de destaque. Trabalhamos com MDF de alta qualidade em todos os
              acabamentos e com madeira maciça, sempre com projeto 3D e montagem pela nossa equipe.
            </motion.p>

            {/* CTAs (Support) */}
            <motion.div
              variants={heroCtaVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.42, delay: reduced ? 0 : 0.13, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <motion.a
                href="#obras"
                whileHover={hoverScale}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_SNAPPY}
                className="px-8 py-4 text-center text-sm font-semibold rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 transition-[background,box-shadow] duration-150 shadow-xl shadow-amber-500/15"
              >
                Ver Projetos
              </motion.a>

              <motion.button
                onClick={() => handleWhatsApp()}
                whileHover={hoverScale}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_SNAPPY}
                className="px-8 py-4 text-center text-sm font-semibold rounded-full bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700/80 transition-[background-color,border-color] duration-150 flex items-center justify-center gap-2.5"
              >
                <IconWhatsApp className="w-4 h-4 text-emerald-400" />
                Conversar com o Marceneiro
              </motion.button>
            </motion.div>

            {/* Stats (Decoration): fade suave */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: reduced ? 0 : 0.18, ease: EASE_OUT }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/[0.08]"
            >
              <div>
                <span className="block text-2xl font-bold font-serif text-stone-100">100%</span>
                <span className="text-xs text-stone-400">Sob Medida</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-serif text-stone-100">MDF</span>
                <span className="text-xs text-stone-400">& Madeira Maciça</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-serif text-stone-100">Vitalícia</span>
                <span className="text-xs text-stone-400">Garantia Estrutural</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-serif text-stone-100">São Paulo</span>
                <span className="text-xs text-stone-400">Ateliê Próprio</span>
              </div>
            </motion.div>
          </div>

          {/* Coluna da Fotografia com efeito Reveal (madeira bruta -> refinada) */}
          <motion.div
            variants={heroImageVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.08, ease: EASE_OUT }}
            className="lg:col-span-5 relative"
          >
            <HeroRevealImage canHover={canHover} reduced={reduced} />
          </motion.div>
        </div>
      </section>

      {/* Catálogo de obras autorais */}
      <section id="obras" className="py-28 px-6 max-w-7xl mx-auto border-t border-white/[0.06] overflow-x-clip">
        {/* Construção: o título é digitado e o resto do cabeçalho surge em seguida */}
        <BlocoConstrucao livre={COREOGRAFIA.projetos.cabecalho.livre}>
          <div className="max-w-2xl mb-12">
            <Surgir faixa={COREOGRAFIA.projetos.cabecalho.rotulo} deslocamento={0}>
              <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
                Portfólio de Projetos
              </span>
            </Surgir>
            <TituloDigitado
              texto="Projetos Realizados pelo Ateliê"
              faixa={COREOGRAFIA.projetos.cabecalho.digitacao}
              cursor={COREOGRAFIA.projetos.cabecalho.cursor}
              className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]"
            />
            <Surgir faixa={COREOGRAFIA.projetos.cabecalho.texto}>
              <p className="text-stone-400 mt-3 text-sm sm:text-base leading-relaxed">
                De cozinhas planejadas em MDF a peças em madeira maciça: cada projeto é desenhado para o espaço e a rotina de quem vai usar.
              </p>
            </Surgir>
          </div>

        {/* Pílulas de Filtro com layoutId e física responsiva */}
        <Surgir faixa={COREOGRAFIA.projetos.cabecalho.filtros} className="flex flex-wrap items-center gap-2.5 mb-12">
          {[
            { id: "todas", label: "Todos" },
            { id: "cozinhas", label: "Cozinhas" },
            { id: "dormitorios", label: "Dormitórios & Closets" },
            { id: "mesas", label: "Mesas de Jantar" },
            { id: "aparadores", label: "Aparadores & Racks" },
            { id: "poltronas", label: "Cadeiras & Poltronas" },
            { id: "autorais", label: "Peças de Autor" }
          ].map((cat) => {
            const ativa = categoriaAtiva === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setCategoriaAtiva(cat.id)}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
                className={`relative px-5 py-2.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${ativa ? "text-stone-950 font-bold" : "text-stone-400 hover:text-stone-200 hover:bg-stone-900/40"
                  }`}
              >
                {ativa && (
                  <motion.div
                    layoutId="pill-active-bg"
                    className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full shadow-md"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </motion.button>
            );
          })}
        </Surgir>
        </BlocoConstrucao>

        {/* Grade de Cards com Layout PopLayout ágil (sem delay em filtros) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {projetosFiltrados.map((projeto, indice) => (
              <motion.div
                key={projeto.id}
                layout={!reduced}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
              >
              <SoltarNaGrade
                indice={indice}
                colunas={colunasProjetos}
                livre={COREOGRAFIA.projetos.cards.livre}
                quem={COREOGRAFIA.projetos.cards.quemPorColuna[indice % colunasProjetos] ?? "marceneiro"}
                dica={indice === 0 ? COREOGRAFIA.projetos.cards.dicaPrimeiro : undefined}
                className="h-full"
              >
              <article
                onClick={() => abrirProjeto(projeto)}
                className="group h-full cursor-pointer bg-[#14120f]/80 rounded-2xl overflow-hidden border border-white/[0.08] hover:border-amber-500/50 transition-[border-color,box-shadow] duration-200 hover:shadow-2xl hover:shadow-black/70 flex flex-col justify-between"
              >
                {/* Imagem do Card */}
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-950">
                    <img
                      src={projeto.imagemCapa}
                      alt={projeto.titulo}
                      loading="lazy"
                      className="w-full h-full object-cover hover-card-zoom transition-transform duration-350 ease-out will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14120f] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-200" />
                    <span className="absolute top-3.5 right-3.5 text-[10px] font-mono bg-[#0d0c0a]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-amber-400 border border-white/[0.08]">
                      {projeto.ano}
                    </span>
                  </div>

                  {/* Detalhes do Card */}
                  <div className="p-6">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-semibold block mb-1.5">
                      {projeto.categoriaNome}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-stone-100 group-hover:text-amber-400 transition-colors duration-150">
                      {projeto.titulo}
                    </h3>
                    <p className="text-stone-400 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
                      {projeto.descricaoCurta}
                    </p>
                  </div>
                </div>

                {/* Rodapé do Card com Meta */}
                <div className="px-6 pb-6 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-stone-400">
                  <span className="truncate max-w-[200px] text-stone-300 font-medium">
                    {projeto.madeiraPrincipal.split("&")[0]}
                  </span>
                  <span className="text-amber-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-200 ease-out">
                    Examinar <IconArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
              </SoltarNaGrade>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Modal de detalhes da obra */}
      <AnimatePresence>
        {projetoSelecionado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setProjetoSelecionado(null)}
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 8 }}
              transition={reduced ? { duration: 0.18 } : SPRING_MODAL}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#151310] border border-white/[0.12] rounded-3xl max-w-4xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl relative"
            >
              {/* Botão Fechar */}
              <button
                onClick={() => setProjetoSelecionado(null)}
                className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-[#0d0c0a]/80 backdrop-blur-md text-stone-300 hover:text-white flex items-center justify-center border border-white/[0.1] transition-[color,transform] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                aria-label="Fechar detalhes da obra"
              >
                <IconClose className="w-4 h-4" />
              </button>

              {/* Foto Principal com crossfade ao alternar miniaturas */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-950 rounded-t-3xl">
                {/* Crossfade sobreposto: a foto nova surge sobre a anterior, sem flash escuro */}
                <AnimatePresence initial={false}>
                  <motion.img
                    key={fotoModalAtiva}
                    src={fotoModalAtiva}
                    alt={projetoSelecionado.titulo}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.1 } }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#151310] via-transparent to-transparent opacity-50 pointer-events-none" />
              </div>

              {/* Seletor de Miniaturas */}
              {projetoSelecionado.fotosAdicionais.length > 0 && (
                <div className="flex items-center gap-3 px-6 sm:px-8 pt-4">
                  {[projetoSelecionado.imagemCapa, ...projetoSelecionado.fotosAdicionais].map((url, idx) => (
                    <button
                      key={idx}
                      onClick={() => setFotoModalAtiva(url)}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-[border-color,opacity,transform] duration-150 active:scale-95 ${fotoModalAtiva === url
                        ? "border-amber-400 scale-105"
                        : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                    >
                      <img src={url} alt={`Vista ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Conteúdo & Especificações */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
                      {projetoSelecionado.categoriaNome} &bull; Ano {projetoSelecionado.ano}
                    </span>
                    <span className="text-xs font-mono text-stone-400">
                      Ferrerlim #{projetoSelecionado.id}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
                    {projetoSelecionado.titulo}
                  </h3>
                </div>

                <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                  {projetoSelecionado.descricaoCompleta}
                </p>

                {/* Grid de Especificações */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-[#1a1714] border border-white/[0.08]">
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
                      Madeira Empregada
                    </span>
                    <span className="text-sm font-semibold text-stone-100 mt-1 block">
                      {projetoSelecionado.madeiraPrincipal}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
                      Dimensões
                    </span>
                    <span className="text-sm font-semibold text-stone-100 mt-1 block">
                      {projetoSelecionado.dimensoes}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
                      Acabamento & Cura
                    </span>
                    <span className="text-sm font-semibold text-stone-100 mt-1 block">
                      {projetoSelecionado.acabamento}
                    </span>
                  </div>
                </div>

                {/* Destaque do Ofício */}
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3">
                  <IconShield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wide text-amber-300 font-semibold block">
                      Encaixe Estrutural Manual
                    </span>
                    <p className="text-xs text-stone-300 mt-0.5">
                      {projetoSelecionado.tipoEncaixe} &mdash; {projetoSelecionado.detalheArtesanal}
                    </p>
                  </div>
                </div>

                {/* Ações do Modal */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                  <span className="text-xs text-stone-400">
                    Tempo estimado de produção: <strong className="text-stone-200">{projetoSelecionado.tempoProducao}</strong>
                  </span>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <motion.button
                      onClick={() => preencherComProjeto(projetoSelecionado)}
                      whileHover={hoverScale}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_SNAPPY}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-[background] duration-150"
                    >
                      Personalizar Esta Peça
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* O ofício e tradição */}
      <section className="py-28 px-6 bg-[#12100d] border-y border-white/[0.06]">
        <Palco alturaVh={COREOGRAFIA.oficio.palco.alturaVh} ancora="oficio">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Fotografia do Ateliê: o cursor desenha a caixa e a foto preenche */}
          <div className="lg:col-span-5 relative">
            <CaixaDesenhada
              faixa={COREOGRAFIA.oficio.foto.faixa}
              livre={COREOGRAFIA.oficio.livre}
              quem={COREOGRAFIA.oficio.foto.quem}
              dica={COREOGRAFIA.oficio.foto.dica}
              medida={COREOGRAFIA.oficio.foto.medida}
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/[0.1] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=80"
                  alt="Ferramentas tradicionais de marcenaria de alta precisão no ateliê Ferrerlim"
                  className="w-full h-full object-cover"
                />
              </div>
            </CaixaDesenhada>

            {/* Citação Flutuante do Marceneiro: empurrada alguns pixels até encaixar */}
            <AjusteFino
              faixa={COREOGRAFIA.oficio.citacao.faixa}
              livre={COREOGRAFIA.oficio.livre}
              quem={COREOGRAFIA.oficio.citacao.quem}
              dica={COREOGRAFIA.oficio.citacao.dica}
              desvio={COREOGRAFIA.oficio.citacao.desvio}
              className="absolute -bottom-6 -right-6 max-w-xs hidden sm:block"
            >
              <div className="p-6 rounded-2xl bg-[#1b1814] border border-amber-500/30 shadow-2xl">
                <p className="font-serif italic text-amber-200/90 text-sm leading-relaxed">
                  &ldquo;Móvel bom é o que se encaixa no espaço e na rotina de quem usa, seja em MDF ou em madeira maciça.&rdquo;
                </p>
                <span className="text-xs font-mono text-stone-400 mt-2 block font-normal">
                  &mdash; Rodrigo Ferrerlim, Ateliê
                </span>
              </div>
            </AjusteFino>
          </div>

          {/* Texto e pilares ficam legíveis desde o início (só a foto e a citação são "construídas");
              no modo tradicional entram juntos, logo depois da foto */}
          <EntradaTradicional atraso={0.08} className="lg:col-span-7 space-y-6">
            <div className="space-y-6">
              <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block font-semibold">
                Como Trabalhamos
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
                Do Projeto 3D à Montagem, Tudo Feito por Nós
              </h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                No ateliê <strong className="text-stone-100 font-semibold">Ferrerlim</strong>, cada projeto começa com medição técnica no local e um projeto 3D aprovado por você. Escolhemos o material certo para cada uso: MDF para armários e planejados, MDF resistente à umidade para áreas molhadas e madeira maciça para peças que pedem esse caráter.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                { num: "01", title: "Medição & Projeto 3D", desc: "Visita técnica, medição precisa do ambiente e projeto 3D para você aprovar cada detalhe antes da produção." },
                { num: "02", title: "MDF & Madeira Certificados", desc: "Chapas de MDF de fabricantes reconhecidos e madeira maciça com Documento de Origem Florestal." },
                { num: "03", title: "Produção de Precisão", desc: "Corte e usinagem precisos, bordas seladas e ferragens com amortecimento. Na madeira maciça, encaixes feitos à mão." },
                { num: "04", title: "Acabamento & Montagem", desc: "Laca PU, laminados, lâminas naturais ou óleos e ceras na madeira maciça. Montagem e limpeza feitas pela nossa equipe." }
              ].map((step) => (
                <div
                  key={step.num}
                  className="p-5 rounded-2xl bg-[#171411] border border-white/[0.08]"
                >
                  <span className="text-amber-400 font-mono text-xs font-bold block mb-1">
                    {step.num}. {step.title}
                  </span>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </EntradaTradicional>
        </div>
        </Palco>
      </section>

      {/* Catálogo de essências nobres */}
      <section id="madeiras" className="py-28 px-6 max-w-7xl mx-auto">
        <FadeInSection reduced={reduced} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
            Materiais com Procedência
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
            MDF e Madeiras Maciças
          </h2>
          <p className="text-stone-400 mt-3 text-sm sm:text-base leading-relaxed">
            Trabalhamos com MDF em todos os acabamentos (BP, laqueado, lâmina natural e resistente à umidade) e com madeiras maciças com Documento de Origem Florestal (DOF / Ibama).
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MADEIRAS_FERRERLIM.map((mad, idx) => (
            <CopiarColar
              key={mad.id}
              indice={idx}
              colunas={colunasMateriais}
              livre={COREOGRAFIA.materiais.livre}
              quem={COREOGRAFIA.materiais.quem}
              dicas={COREOGRAFIA.materiais.dicas}
              className="h-full"
            >
              <MadeiraCard mad={mad} canHover={canHover} reduced={reduced} onSelect={setMadeiraDetalhe} />
            </CopiarColar>
          ))}
        </div>
      </section>

      {/* Modal de Detalhe da Madeira */}
      <AnimatePresence>
        {madeiraDetalhe && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setMadeiraDetalhe(null)}
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              transition={reduced ? { duration: 0.18 } : SPRING_MODAL}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#171411] border border-white/[0.12] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl relative"
            >
              <button
                onClick={() => setMadeiraDetalhe(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-stone-900/80 text-stone-300 hover:text-white flex items-center justify-center border border-white/[0.1] transition-[color,transform] duration-150 active:scale-95"
                aria-label="Fechar"
              >
                <IconClose className="w-4 h-4" />
              </button>

              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-stone-950">
                <img src={madeiraDetalhe.foto} alt={madeiraDetalhe.nome} className="w-full h-full object-cover" />
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-1">
                  {madeiraDetalhe.nomeCientifico}
                </span>
                <h3 className="text-2xl font-serif font-bold text-stone-100">
                  {madeiraDetalhe.nome}
                </h3>
              </div>

              <div className="space-y-3 text-xs text-stone-300">
                <p><strong className="text-stone-100">Tonalidade:</strong> {madeiraDetalhe.tom}</p>
                <p><strong className="text-stone-100">Dureza / Resistência:</strong> {madeiraDetalhe.dureza}</p>
                <p><strong className="text-stone-100">Densidade Específica:</strong> {madeiraDetalhe.densidade}</p>
                <p><strong className="text-stone-100">Origem & Manejo:</strong> {madeiraDetalhe.origem}</p>
                <p><strong className="text-stone-100">Uso Recomendado:</strong> {madeiraDetalhe.usoIdeal}</p>
              </div>

              <button
                onClick={() => {
                  setSimMadeira(madeiraDetalhe.nome);
                  setMadeiraDetalhe(null);
                  document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                Configurar Projeto com este Material
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulador de projeto sob medida */}
      <section id="simulador" className="py-28 px-6 bg-[#13110e] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <FadeInSection reduced={reduced} className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
              Simulador Ferrerlim
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
              Planeje Seu Móvel Sob Medida
            </h2>
            <p className="text-stone-400 mt-3 text-sm sm:text-base leading-relaxed">
              Selecione os parâmetros fundamentais para receber uma estimativa técnica detalhada e cronograma do ateliê.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Controles do Simulador */}
            <div className="lg:col-span-7 bg-[#171411] border border-white/[0.08] p-6 sm:p-8 rounded-3xl space-y-6">
              {/* Etapa 1: Tipo de Móvel */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-amber-400 mb-3 font-semibold">
                  1. Tipologia do Móvel
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {["Cozinha Planejada", "Dormitório / Closet", "Home Office", "Banheiro / Lavanderia", "Painel / Rack de TV", "Mesa de Jantar", "Cadeira / Poltrona", "Peça Autoral"].map((tipo) => (
                    <motion.button
                      type="button"
                      key={tipo}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setSimTipo(tipo)}
                      className={`py-3 px-3 rounded-xl text-xs font-medium border text-center transition-[background-color,border-color,color,box-shadow] duration-150 ${simTipo === tipo
                        ? "bg-amber-500 text-stone-950 border-amber-500 font-bold shadow-lg shadow-amber-500/20"
                        : "bg-stone-900/60 text-stone-400 border-white/[0.06] hover:border-stone-700"
                        }`}
                    >
                      {tipo}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Etapa 2: Madeira Preferida */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-amber-400 mb-3 font-semibold">
                  2. Material
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {MADEIRAS_FERRERLIM.map((m) => m.nome).map((mad) => (
                    <motion.button
                      type="button"
                      key={mad}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setSimMadeira(mad)}
                      className={`py-3 px-3 rounded-xl text-xs font-medium border text-center transition-[background-color,border-color,color,box-shadow] duration-150 ${simMadeira === mad
                        ? "bg-amber-500 text-stone-950 border-amber-500 font-bold shadow-lg shadow-amber-500/20"
                        : "bg-stone-900/60 text-stone-400 border-white/[0.06] hover:border-stone-700"
                        }`}
                    >
                      {mad}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Etapa 3: Dimensão / Escala */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-amber-400 mb-3 font-semibold">
                  3. Escala &amp; Dimensões Estimadas
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    "Peça avulsa (até 2 m)",
                    "Ambiente médio (2 a 4 m lineares)",
                    "Ambiente completo (acima de 4 m)"
                  ].map((dim) => (
                    <motion.button
                      type="button"
                      key={dim}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setSimDimensao(dim)}
                      className={`py-3 px-3 rounded-xl text-xs font-medium border text-center transition-[background-color,border-color,color,box-shadow] duration-150 ${simDimensao === dim
                        ? "bg-amber-500 text-stone-950 border-amber-500 font-bold shadow-lg shadow-amber-500/20"
                        : "bg-stone-900/60 text-stone-400 border-white/[0.06] hover:border-stone-700"
                        }`}
                    >
                      {dim}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Etapa 4: Acabamento & Toque */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-amber-400 mb-3 font-semibold">
                  4. Tipo de Acabamento
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    "Laca PU Fosca ou Brilho",
                    "Laminado BP (Cores & Amadeirados)",
                    "Lâmina Natural com Verniz",
                    "Óleo & Cera (Madeira Maciça)"
                  ].map((acab) => (
                    <motion.button
                      type="button"
                      key={acab}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setSimAcabamento(acab)}
                      className={`py-3 px-3 rounded-xl text-xs font-medium border text-center transition-[background-color,border-color,color,box-shadow] duration-150 ${simAcabamento === acab
                        ? "bg-amber-500 text-stone-950 border-amber-500 font-bold shadow-lg shadow-amber-500/20"
                        : "bg-stone-900/60 text-stone-400 border-white/[0.06] hover:border-stone-700"
                        }`}
                    >
                      {acab}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Painel Resumo em Tempo Real & Formulário */}
            <div className="lg:col-span-5 bg-[#171411] border border-amber-500/30 p-6 sm:p-8 rounded-3xl space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block mb-1">
                  Resumo da Simulação
                </span>
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={simTipo}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14, ease: EASE_OUT }}
                    className="text-2xl font-serif font-bold text-stone-100"
                  >
                    {simTipo} sob medida
                  </motion.h3>
                </AnimatePresence>
              </div>

              {/* Caixa de resumo: puxada pela alça até o tamanho final */}
              <RedimensionarPainel
                livre={COREOGRAFIA.simulador.livre}
                quem={COREOGRAFIA.simulador.quem}
                dica={COREOGRAFIA.simulador.dica}
                inicio={COREOGRAFIA.simulador.inicio}
                raio={16}
                painelClassName="space-y-3 p-4 rounded-2xl bg-[#12100d] border border-white/[0.06] text-xs"
              >
                {[
                  { label: "Madeira:", value: simMadeira },
                  { label: "Dimensão:", value: simDimensao },
                  { label: "Acabamento:", value: simAcabamento }
                ].map((row) => (
                  <div key={row.label} className="flex justify-between py-1 border-b border-white/[0.04] gap-4">
                    <span className="text-stone-400 shrink-0">{row.label}</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={row.value}
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                        className="text-stone-200 font-medium text-right"
                      >
                        {row.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                ))}
                <div className="flex justify-between py-1">
                  <span className="text-stone-400">Tempo de Ateliê:</span>
                  <span className="text-amber-400 font-semibold font-mono">4 a 6 semanas</span>
                </div>
              </RedimensionarPainel>

              {/* Cross-fade suavizado com blur leve entre formulário e confirmação */}
              <AnimatePresence mode="wait">
                {formEnviado ? (
                  <motion.div
                    key="success"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.26, ease: EASE_OUT }}
                    className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center space-y-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center mx-auto">
                      <IconCheck className="w-5 h-5" draw={!reduced} />
                    </div>
                    <h4 className="font-serif font-bold text-lg text-stone-100">
                      Solicitação Recebida no Ateliê!
                    </h4>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Entraremos em contato com a viabilidade técnica e croquis preliminar em até 24 horas úteis.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(3px)" }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    onSubmit={handleEnviarOrcamento}
                    className="space-y-4"
                  >
                    <div>
                      <label htmlFor={`${formId}-nome`} className="block text-xs text-stone-400 mb-1">
                        Seu Nome Completo
                      </label>
                      <input
                        id={`${formId}-nome`}
                        type="text"
                        required
                        value={formNome}
                        onChange={(e) => setFormNome(e.target.value)}
                        placeholder="Ex: Carlos Mendonça"
                        className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor={`${formId}-tel`} className="block text-xs text-stone-400 mb-1">
                          Telefone / WhatsApp
                        </label>
                        <input
                          id={`${formId}-tel`}
                          type="tel"
                          required
                          value={formTelefone}
                          onChange={(e) => setFormTelefone(e.target.value)}
                          placeholder="(11) 98765-4321"
                          className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
                        />
                      </div>
                      <div>
                        <label htmlFor={`${formId}-email`} className="block text-xs text-stone-400 mb-1">
                          E-mail
                        </label>
                        <input
                          id={`${formId}-email`}
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="carlos@exemplo.com"
                          className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`${formId}-msg`} className="block text-xs text-stone-400 mb-1">
                        Notas Especiais de Arquitetura (Opcional)
                      </label>
                      <textarea
                        id={`${formId}-msg`}
                        rows={2}
                        value={formMensagem}
                        onChange={(e) => setFormMensagem(e.target.value)}
                        placeholder="Espaço disponível na sala de jantar, iluminação, tom do piso..."
                        className="w-full bg-[#12100d] border border-white/[0.08] rounded-xl px-4 py-3 text-stone-100 text-base focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-[border-color,box-shadow] duration-150"
                      />
                    </div>

                    <div className="flex flex-col gap-3 pt-2">
                      <motion.button
                        type="submit"
                        whileHover={hoverScale}
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_SNAPPY}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-sm tracking-wide transition-[background] duration-150 shadow-lg shadow-amber-500/20"
                      >
                        Solicitar Orçamento Formal
                      </motion.button>

                      <button
                        type="button"
                        onClick={() =>
                          handleWhatsApp(
                            `Olá, Ateliê Ferrerlim! Simulei no site um projeto de ${simTipo} em ${simMadeira} (${simDimensao}) com acabamento em ${simAcabamento}. Gostaria de orçar com vocês!`
                          )
                        }
                        className="w-full py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98]"
                      >
                        <IconWhatsApp className="w-4 h-4" /> Enviar Configuração no WhatsApp
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos com entrada em onda assimétrica */}
      <section className="py-28 px-6 bg-[#110f0d] border-t border-white/[0.06]">
        <Palco alturaVh={COREOGRAFIA.depoimentos.palco.alturaVh} ancora="depoimentos">
        <div className="max-w-6xl mx-auto">
          <EntradaTradicional className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
              Reconhecimento &amp; Confiança
            </span>
            <h2 className="text-3xl font-serif font-bold text-stone-100 tracking-[-0.02em]">
              O Que Dizem Nossos Clientes e Parceiros
            </h2>
          </EntradaTradicional>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEPOIMENTOS_CLIENTES.map((dep, index) => {
              const pintura = COREOGRAFIA.depoimentos.cards[index % COREOGRAFIA.depoimentos.cards.length];
              return (
                <PinturaCard
                  key={dep.autor}
                  faixa={pintura?.faixa}
                  livre={COREOGRAFIA.depoimentos.livre}
                  quem={pintura?.quem ?? "acabamento"}
                  dica={pintura?.dica}
                  origem={pintura?.origem ?? { x: 50, y: 40 }}
                  textura={essenciaNogueiraImg}
                  className="p-7 flex flex-col"
                  fundoClassName="rounded-2xl bg-[#161411] border border-white/[0.08]"
                  indice={index}
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-400 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-sm">★</span>
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-stone-300 italic leading-relaxed font-light">
                      &ldquo;{dep.texto}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <span className="font-serif font-bold text-stone-100 text-sm block">
                      {dep.autor}
                    </span>
                    <span className="text-[11px] text-amber-400 font-mono block mt-0.5">
                      {dep.local} &bull; {dep.projeto}
                    </span>
                  </div>
                </PinturaCard>
              );
            })}
          </div>
        </div>
        </Palco>
      </section>

      {/* Botão flutuante do WhatsApp */}
      <motion.button
        onClick={() => handleWhatsApp()}
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={canHover && !reduced ? { scale: 1.04 } : undefined}
        whileTap={{ scale: 0.95 }}
        transition={{ ...SPRING_SNAPPY, opacity: { duration: 0.3, delay: 0.6 }, y: { ...SPRING_SNAPPY, delay: 0.6 } }}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl flex items-center gap-2.5 border border-emerald-400/30 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        aria-label="Falar com o Marceneiro no WhatsApp"
      >
        <IconWhatsApp className="w-5 h-5" />
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide">
          Ateliê Online
        </span>
      </motion.button>

      {/* Rodapé institucional */}
      <footer className="border-t border-white/[0.08] bg-[#0a0908] py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3.5">
            <LogoFerrerlim className="w-9 h-9" />
            <div>
              <span className="font-serif text-xl font-bold tracking-tight text-stone-100">
                FERRERLIM
              </span>
              <p className="text-xs text-stone-400 mt-0.5">
                Móveis Planejados em MDF &bull; Madeira Maciça Certificada
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-stone-400">
            <span>{CONTATO_ATELIE.cidade}</span>
            <span>Telefone: {CONTATO_ATELIE.telefone}</span>
            <span>{CONTATO_ATELIE.email}</span>
          </div>

          <p className="text-[11px] font-mono text-stone-500">
            &copy; {new Date().getFullYear()} Ferrerlim. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
    </ProvedorConstrucao>
  );
}
