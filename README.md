# 🪵 marceRI — Portfólio de Marcenaria Artesanal

> Vitrine digital para marcenaria fina. Site estático, somente frontend.

[Abrir o site](https://uservesper.github.io/marceRi/) ou [ferrerlim.vercel.app](https://ferrerlim.vercel.app/)


## Stack

React 19, TypeScript, Vite, Tailwind CSS v4 e Motion, em um workspace pnpm.

O conteúdo do site fica em `apps/web/src/data/`.

## Estrutura

```
apps/web/src/
├── assets/       # Imagens
├── components/   # Componentes reutilizáveis
├── construcao/   # Animação de construção da página
├── contexts/     # Estado compartilhado
├── data/         # Conteúdo do site
├── hooks/
├── lib/
└── sections/     # Seções da página
```

## Execução local

Requer Node.js 26+ e pnpm 9.

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

Outros comandos: `pnpm typecheck`, `pnpm lint`, `pnpm build`.

## Deploy

Cada push na `main` publica o site no GitHub Pages (`.github/workflows/deploy-pages.yml`).

## Licença

Distribuído sob a licença MIT.
