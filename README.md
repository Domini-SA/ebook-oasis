# Ebook Oasis — site (Fourteen Quiet Nights)

Landing page, checkout, biblioteca e páginas legais do infoproduto "Fourteen Quiet Nights", um plano de 14 noites em
ebook (guia + plano + checklist + worksheet), na direção visual **A — Última Luz** (aprovada em 2026-11-09 no 05/09).
Mesmo molde e stack do `ebook-harbor`, `ebook-vault`, `fit-bodys-pro`, `ler-bem` e `motor-page`.
Fonte do design: as telas exportadas em `figma/` (capa, 01–05, **06 Website Design**, **07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5204
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5205)
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: Sora 100/300/400/600/700 nos títulos, Manrope 400/500/600/700 no corpo, na interface e no aviso).

## Telas

| Rota                                           | Tela do Figma (06)             | Estados                                                                                                                                                                                                             |
| ---------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                            | Home desktop 1440 / mobile 390 | herói com a capa-persiana · o plano (janela de 14 lâminas + régua) · o que vem (4 peças na prateleira) · amostra (noite 03) · para quem é · preço · FAQ · rodapé. Mobile: menu em tela cheia e barra fixa de compra |
| `/checkout`                                    | Checkout 2thx — 7 estados      | inicial · processando ("Processing payment…", sem clique duplo) · erro de rede · recusado (`?payment=declined`) · sucesso = `/thanks`. No mobile o resumo vira bloco recolhível                                     |
| `/thanks`                                      | Thanks                         | `?ref=` → "Thank you. Night 01 starts tonight." + nº do pedido + régua na noite 01 · sem `ref` → "We couldn’t find this order."                                                                                     |
| `/access`                                      | /access + Biblioteca           | entrada por link mágico (validação com ícone + texto) · link enviado · link expirado · pagamento em confirmação · biblioteca · arquivos sendo preparados · download sem conexão                                     |
| `/terms` `/privacy` `/refund` `/health-notice` | sitemap 04                     |                                                                                                                                                                                                                     |
| qualquer outra                                 | 404                            | "This page has gone to sleep." + capa na noite 14, `noindex`                                                                                                                                                        |

URLs de demonstração: `/access?token=demo`, `/access?token=expired`, `/access?order=pending`, `/access?files=preparing`,
`/access?download=fail`, `/thanks?ref=EO-DEMO`, `/checkout?payment=declined`.

## Onde mexer

- Texto: `src/shared/content.ts` (todo o copy, preço, contato, legais).
- Tokens: `src/styles.css` (`@theme` copiado do 07: cores, Sora/Manrope, escala de texto com `clamp` entre 390 e 1440,
  raio 0, motion).
- Assinaturas da direção: `src/shared/design-system/components/Book.tsx` (Book · Blind), `NightRuler.tsx` (Night
  ruler) e `Pieces.tsx` (Piece under light).
- Seções da home: `src/features/home/sections/`.

## Motion

- Tokens do 07: fast 150, base 240, slow 600, **slat 900 ms**; easings standard `(0.2,0,0,1)`, out `(0,0,0.2,1)` e
  slat `(0.65,0,0.35,1)`. Só opacidade e transform.
- **Assinatura:** as 14 lâminas da capa fecham uma a uma **ligadas à rolagem** (scaleY por lâmina, curva slat, atraso na
  razão 60/900 ms). Nada se move sozinho na primeira dobra. A persiana da seção do plano repete o gesto.
- Entrada de seção uma vez: o objeto aceso primeiro (opacidade), o texto depois (translateY 16 → 0). A régua sobe as
  lâminas âmbar uma vez, 60 ms entre elas.
- Com "reduzir movimento": capa parada na noite 1, persiana parada no estado final, seções já visíveis, FAQ e menu sem
  transição, spinner substituído pelo texto.

## Conteúdo fictício

Marcados `FICTÍCIO` em `src/shared/content.ts` (o 09 deixa tudo pendente com o cliente):

- produto e título "Fourteen Quiet Nights", preço **US$24**, reembolso de 14 dias, e-mail `hello@ebookoasisstore.com`;
- a página da noite 03 e o PDF `public/samples/night-03.pdf` (amostra-modelo de uma página, gerada para o site);
- data de compra da biblioteca e textos legais.

**Autor em aberto:** o 06 não tem seção de autor, e o site não inventa um. Antes de publicar ainda faltam a revisão do
conteúdo por profissional de saúde e a revisão jurídica do aviso de saúde (09). O aviso completo aparece na primeira
dobra, no rodapé, em `/thanks`, na biblioteca e em `/health-notice`.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

1. `/checkout`: **Pay US$24.00** → `POST /api/checkout` com `{ product: 'guide', ref }` (ref `EO-…`).
2. `server/checkout.mjs` monta `{ token, secret, amount, method_pay: 'card', postback, return_url }`, chama
   `POST {DOMINIPAY_API_URL}/api/wallet/deposit/payment` e devolve o `checkout_url`; o browser redireciona.
3. O provedor devolve para `/thanks?ref=<pedido>`. `/api/webhook` hoje só registra o recebimento; liberar a biblioteca
   entra ali.
4. Sem credenciais: `503 not_configured`, a tela mostra o erro de rede ("You have not been charged") e nada é cobrado.

Preço autoritativo no servidor: `PRICES = { guide: 24 }`. **Ao mudar `PRICE` em `content.ts`, atualize os dois.**
Testado contra uma API Dominipay falsa local: redirect, `amount: 24` mesmo com preço adulterado no body, produto inválido
→ 400 e sem credenciais → 503. A cobrança real ainda depende das credenciais no `.env`.

Produção: `dist/` no nginx (`deploy/ebook-oasis.conf`) e `server/checkout.mjs` sob systemd/supervisor em :8787.

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages. Aqui seguimos o molde dos outros sites: React + Framer Motion, nginx + endpoint
  Node.
- O checkout do 06 desenha o formulário de cartão. Como o cartão é digitado na página hospedada do provedor, o
  `/checkout` daqui mostra o resumo, o botão e os estados processando / erro de rede / recusado. A validação de campo
  (cartão incompleto, validade vencida) acontece na página do provedor.
- O mobile do 06 não tem CTA no herói. A regra do projeto pede CTA na primeira tela, então o herói mobile ganhou o botão,
  e a barra fixa aparece quando ele sai da tela.
- Na biblioteca, o e-mail e "Sign out" ficam no topo do conteúdo, não na nav.
- O sitemap 04 cita "sobre o autor" na home, mas o 06 não tem essa seção e o autor está em aberto. Fica de fora até o 09
  definir.
- Banner de cookies (08) não foi incluído: o site não usa cookies não essenciais nem analytics ("se contratado").
