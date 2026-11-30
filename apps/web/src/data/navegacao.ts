export interface LinkNavegacao {
  href: `#${string}`;
  label: string;
}

/** Âncoras do menu: os ids ficam nas seções (ou nos Palcos da construção) */
export const LINKS_DESKTOP: LinkNavegacao[] = [
  { href: "#obras", label: "Projetos" },
  { href: "#oficio", label: "O Ofício" },
  { href: "#madeiras", label: "Materiais" },
  { href: "#simulador", label: "Simulador" },
  { href: "#depoimentos", label: "Clientes" }
];

export const LINKS_MOBILE: LinkNavegacao[] = [
  { href: "#obras", label: "Projetos Realizados" },
  { href: "#oficio", label: "Como Trabalhamos" },
  { href: "#madeiras", label: "MDF & Madeiras" },
  { href: "#simulador", label: "Simulador de Projeto Sob Medida" },
  { href: "#depoimentos", label: "Arquitetos & Colecionadores" }
];
