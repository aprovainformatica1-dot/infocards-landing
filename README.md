# InfoCards — Landing Page

Landing page de alta conversão para o material digital **InfoCards – Informática
para Concursos**, construída com Next.js 14 (App Router), Tailwind CSS,
Framer Motion e ícones Lucide.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Deploy no Vercel

1. Suba esta pasta para um repositório no GitHub/GitLab/Bitbucket.
2. Em [vercel.com](https://vercel.com), clique em **New Project** e importe o
   repositório.
3. O Vercel detecta o Next.js automaticamente — não é necessário configurar
   nada. Clique em **Deploy**.

## O que substituir antes de publicar

| O que substituir | Onde encontrar |
|---|---|
| Link de checkout da Kiwify | `components/FinalCTA.tsx` — troque o `href="#"` no botão principal (comentário `LINK_DE_CHECKOUT_KIWIFY_AQUI`). Recomenda-se repetir o mesmo link no botão do `components/Hero.tsx` (`href="#comprar"` já rola até a seção final — se preferir link direto, troque lá também). |
| Imagem do material / mockup | `components/Solution.tsx` — bloco com borda tracejada "IMAGEM_MAPA_MENTAL_EXEMPLO". Substitua por um `<Image />` do `next/image` apontando para um arquivo em `/public`. |
| Vídeo de demonstração | O botão "Assistir demonstração" no Hero rola até a seção `#demonstracao` (Solução). Se preferir abrir um vídeo em modal ou nova aba, troque o `href` em `components/Hero.tsx`. |
| Depoimentos | `components/Testimonials.tsx` — array `TESTIMONIALS`. Os nomes e textos atuais são fictícios (placeholders) e devem ser substituídos pelos depoimentos reais dos seus alunos. |
| Textos, preços, garantia | Cada seção fica em um arquivo próprio dentro de `components/`, nomeado de forma autoexplicativa (`Hero`, `Problem`, `Solution`, `WhatsIncluded`, `MembersArea`, `Bonus`, `Benefits`, `ForWhom`, `Testimonials`, `Guarantee`, `FAQ`, `FinalCTA`). |

## Estrutura

```
app/
  layout.tsx      # fontes, metadata/SEO
  page.tsx        # monta todas as seções
  globals.css      # estilos base e tokens
components/         # uma seção por arquivo
lib/utils.ts        # helper cn()
```

## Identidade visual

- Cores: azul-marinho `#0B2545`, azul `#1E4FD9`, amarelo `#FFC93C`, branco-gelo
  `#F7F9FC` — configuradas em `tailwind.config.ts`.
- Tipografia: Sora (títulos), Inter (texto), JetBrains Mono (tags/labels) —
  carregadas via `next/font` em `app/layout.tsx`.
- Elemento de assinatura: o mapa mental animado do Hero
  (`components/MindMapSignature.tsx`), cujo motivo de "nó + ramificação" se
  repete como marcador de seção e nos cards de módulo da Área de Membros.

## Acessibilidade e performance

- Movimento reduzido é respeitado via `prefers-reduced-motion` em
  `globals.css`.
- Foco de teclado visível em links e botões.
- Sem uso de `localStorage`/`sessionStorage`.
