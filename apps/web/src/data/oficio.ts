export interface PilarOficio {
  num: string;
  title: string;
  desc: string;
}

export const PILARES_OFICIO: PilarOficio[] = [
  {
    num: "01",
    title: "Medição & Projeto 3D",
    desc: "Visita técnica, medição precisa do ambiente e projeto 3D para você aprovar cada detalhe antes da produção."
  },
  {
    num: "02",
    title: "MDF & Madeira Certificados",
    desc: "Chapas de MDF de fabricantes reconhecidos e madeira maciça com Documento de Origem Florestal."
  },
  {
    num: "03",
    title: "Produção de Precisão",
    desc: "Corte e usinagem precisos, bordas seladas e ferragens com amortecimento. Na madeira maciça, encaixes feitos à mão."
  },
  {
    num: "04",
    title: "Acabamento & Montagem",
    desc: "Laca PU, laminados, lâminas naturais ou óleos e ceras na madeira maciça. Montagem e limpeza feitas pela nossa equipe."
  }
];
