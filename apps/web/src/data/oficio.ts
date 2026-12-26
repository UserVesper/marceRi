export interface PilarOficio {
  num: string;
  title: string;
  desc: string;
}

export const PILARES_OFICIO: PilarOficio[] = [
  {
    num: "01",
    title: "Medição & Projeto",
    desc: "Visita técnica, medição precisa do ambiente e projeto para você aprovar cada detalhe antes da produção."
  },
  {
    num: "02",
    title: "MDF Certificado",
    desc: "Chapas de MDF de fabricantes reconhecidos."
  },
  {
    num: "03",
    title: "Produção de Precisão",
    desc: "Corte e usinagem precisos, bordas seladas e ferragens com amortecimento."
  },
  {
    num: "04",
    title: "Acabamento & Montagem",
    desc: "Montagem e limpeza feitas pela nossa equipe."
  }
];
