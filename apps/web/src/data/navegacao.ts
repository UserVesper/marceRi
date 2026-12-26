export interface LinkNavegacao {
  href: `#${string}`;
  label: string;
}

/** Âncoras do menu: os ids ficam nas próprias seções */
export const LINKS_DESKTOP: LinkNavegacao[] = [
  { href: "#obras", label: "Projetos" },
  { href: "#oficio", label: "O Ofício" },
  { href: "#simulador", label: "Simulador" }
];

export const LINKS_MOBILE: LinkNavegacao[] = [
  { href: "#obras", label: "Projetos Realizados" },
  { href: "#oficio", label: "Como Trabalhamos" },
  { href: "#simulador", label: "Simulador de Projeto Sob Medida" }
];
