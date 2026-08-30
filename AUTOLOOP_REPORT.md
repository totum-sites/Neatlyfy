# Neatlyfy Auto-loop — Relatório Final

Data: 2026-08-30

## PRs abertos (nenhum mergeado)

- Fase 1 — Foundation — PR #1 — https://github.com/totum-sites/Neatlyfy/pull/1
- Fase 2 — Home + Cleaning — PR #2 — https://github.com/totum-sites/Neatlyfy/pull/2
- Fase 3 — Marketplace flow — PR #3 — https://github.com/totum-sites/Neatlyfy/pull/3
- Fase 4 — Institutional — PR #4 — https://github.com/totum-sites/Neatlyfy/pull/4
- Fase 5 — ERP visual — PR #5 — https://github.com/totum-sites/Neatlyfy/pull/5
- Fase 6 — SEO + Chat + Social — PR #6 — https://github.com/totum-sites/Neatlyfy/pull/6
- Fase 7 — Final Review — PR #7 — (aberto ao final desta fase, ver link no comentário de fechamento)

Nota: as branches são EMPILHADAS (cada uma nasce da anterior, não de `main` — decisão registrada na Fase 1
em `AUTOLOOP_LOG.md`). Cada PR usa `--base main` para que o preview Vercel de cada um mostre o diff
cumulativo completo até aquele ponto (17 rotas navegáveis desde a Fase 1).

**Recomenda-se ao Rael revisar e mergear NA ORDEM (#1 → #7)** para evitar conflitos — mergear fora de
ordem (ex: #4 antes de #3) vai gerar conflitos, já que cada branch contém o histórico de commits de todas
as anteriores.

## Defaults aplicados (da seção 1 do prompt original)

- **Chat widget**: Tawk.to, script de embed em `Site/index.html` com placeholders `TAWK_PROPERTY_ID_TODO` /
  `WIDGET_ID_TODO` (Fase 6). Gera um 400 esperado no console até o Rael preencher os IDs reais.
- **Fotos**: Unsplash, estilo realista documental, URLs diretas `images.unsplash.com/photo-<id>` (o
  `source.unsplash.com` por keyword está descontinuado — descoberto na Fase 2). Atribuição no Footer
  ("Photography via Unsplash", link para unsplash.com), aplicada desde a Fase 2.
- **Copy**: 100% EN em todas as páginas.
- **Toggle EN|ES**: visual no header, sem tradução real ainda (conforme escopo).
- **Charts**: `recharts` (instalado `^3.10.1` em vez do `2.x` sugerido — ver assunção da Fase 1 abaixo),
  usado no `ProDashboard.jsx`.
- **State ERP**: `localStorage` puro, prefixo `neatlyfy:` (`Site/src/lib/localStorage.js`), usado em
  `/pro/*` para leads e ordens de serviço, e em `/request` → `/pros` para o resumo do pedido.
- **Merge**: nenhuma branch foi mergeada em `main` em nenhuma das 7 fases. Todos os 7 PRs seguem abertos
  para revisão do Rael.

## Decisões/assunções registradas (compiladas de AUTOLOOP_LOG.md)

### Fase 1 — Foundation
- Branches empilhadas (não a partir de `main`) — decisão estrutural que vale para todo o loop.
- `react-helmet-async@2.x` conflitava com React 19 (`ERESOLVE`); instalado `^3.0.0` (peer `react@^19` oficial).
- `recharts@2.x` está descontinuado e só funcionava com React 19 por acaso; instalado `^3.10.1` (peer oficial).
- `npm audit fix` resolveu 1 vulnerabilidade "high" transitiva (`nanoid`) sem downgrade de dependência direta.
- Assets de marca copiados (não movidos) de `brand/` para `Site/public/brand/` — Vite só serve estático de `Site/public/`.
- Removida tag `apple-touch-icon` morta (PNG nunca existiu no repo).
- `pros.js`/`reviews.js`: `spec/seed-data.json` só tinha 1 pro de cleaning; criados 8 pros mock cobrindo os 14 sub-serviços, todos marcados `mock: true`, avatares via `ui-avatars.com` (iniciais geradas, não fotos reais de ninguém).
- `App.jsx` reescrito com rota de layout aninhada (`<Outlet />`); `/request` fica fora do `Layout` (sem Navbar/Footer), conforme `composition-map.md`.

### Fase 2 — Home + Cleaning
- `source.unsplash.com` está morto (503); todas as fotos usam URLs diretas `images.unsplash.com/photo-<id>`, validadas por `curl` (200) **e** inspeção visual do conteúdo antes de entrar no código.
- Bug de layout corrigido: `lg:row-span-2` num grid com linhas implícitas criava um vão vazio de ~600px na Home; corrigido trocando para altura fixa.
- Ferramenta de browser instável neste ambiente (scroll+screenshot intercalado falhava); workaround: `resize_window` com altura grande + `navigate` fresco.
- `Site/src/lib/icons.js` criado como mapa `slug → ícone Lucide` (decisão de apresentação, não altera dados da Fase 1); todos os nomes de ícone verificados antes do uso.
- Busca da hero não persiste query nem pré-popula o wizard — decisão consciente de não fabricar integração parcial (a Fase 3 resolveria se fizesse sentido).

### Fase 3 — Marketplace flow
- `RequestWizard` → `ProsList` integrados via `localStorage` (`neatlyfy:request`), porque nascem na mesma fase e `composition-map.md` já especifica o painel "Your request" em `/pros`.
- `src/data/market.js` criado (fora do escopo literal) para não duplicar a lista de bairros de Miami entre o wizard e `BecomeAPro.jsx`.
- `BecomeAPro.jsx` StatBand: terceiro stat trocado de "9 leads/semana" (métrica agregada bloqueada por CI-01, sem dado real) por `market.quoteCap` ("5 max quotes per job") — regra estrutural real, não uma métrica de resultado inventada.
- Pricing copy usa literalmente `leadPricing.approvedCopy` de `spec/seed-data.json`, evitando explicitamente a frase rejeitada (`rejectedCopy`).
- `ProProfile.jsx` "Message" não navega a lugar nenhum — mostra nota inline honesta em vez de simular uma conversa inexistente.
- Bug corrigido: `<select>` "Sort" de `ProsList.jsx` sem breakpoint no `ml-auto` quebrava o layout em mobile quando o `FilterBar` envolvia linha — corrigido para `sm:ml-auto`.

### Fase 4 — Institutional
- `About.jsx` construído do zero (sem mockup aprovado) a partir do PRD; faixa de números reaproveita apenas valores já aprovados (`verificationSla`, `quoteCap`, "$0 to ask for a quote") — nenhum número novo inventado; nota explícita de que pro count/rating/depoimentos ainda não existem (CI-01).
- `Contact.jsx`: `WHATSAPP_NUMBER_TODO` (placeholder deliberadamente inválido, `1XXXXXXXXXX`) e `CONTACT_EMAIL` (`hello@neatlyfy.com`, convenção de domínio próprio, não dado inventado de terceiro).
- `MAPS_EMBED_TODO`: decisão de **não** deixar um `<iframe src="MAPS_EMBED_TODO">` ativo (geraria erro de rede visível); optou-se por bloco comentado + placeholder visual "Map coming soon" honesto.
- `Catalog.jsx` diferenciado deliberadamente de `CategoryDetail.jsx` (Fase 2): tratamento de tabela/catálogo densa em vez de hero de marketing, com filtro por unidade e sort por preço, 100% client-side sobre os 14 itens reais.

### Fase 5 — ERP visual
- Escopo `/pro/*` confirmado como livre em `composition-map.md` ("fora do escopo atual" nos mockups aprovados) — as 6 telas foram construídas do zero sobre os design tokens.
- `sonner` instalado para toasts (única dependência nova da fase), montado uma vez em `App.jsx`.
- Sem autenticação real: todas as telas simulam o mesmo pro logado (Sofia Reyes, canônica de `spec/seed-data.json`); leads/OS seed usam apenas serviços/bairros que ela realmente lista.
- Seed movido de `useEffect` (sugestão do prompt) para uma chamada síncrona em `main.jsx`, corrigindo uma race condition de render que deixava o dashboard vazio no primeiro load.
- 5 leads + 3 OS mock (`src/lib/erpSeed.js`), coerentes entre si (`OS-1001` é a conversão literal do lead `won` `lead-4`).
- Gráfico do dashboard é misto por honestidade: 5 meses anteriores explicitamente rotulados como ilustrativos, mês corrente calculado ao vivo a partir do `localStorage` real.
- Delete de OS usa confirmação inline (sem modal, sem lib nova).
- `ProPremium.jsx` sem checkout real — toast informativo; card de preço rotulado "illustrative for this preview".

### Fase 6 — SEO + Chat + Social
- Instrução explícita desta sessão já removia o `geo-seo-claude` via `curl | bash` do escopo dessa fase (a mesma política de segurança aplicada agora na Fase 7).
- **Bug real encontrado e corrigido**: `react-helmet-async@3.0.0` em React 19 só deduplica `<title>`, não `<meta>`, entre múltiplos `<Helmet>` simultâneos — causava meta tags duplicadas (estática de `index.html` + a da página) em toda rota com SEO próprio. Corrigido removendo as tags estáticas `description`/`og:*`/`twitter:*` de `index.html` e criando um `DefaultSeo` condicional em `App.jsx` que nunca renderiza nas 7 rotas que já têm `<Seo>` própria.
- `lucide-react@1.28.0` removeu todos os ícones de marca/rede social; criado `SocialIcons.jsx` com 3 SVGs inline (Instagram/Facebook/LinkedIn), estilo Feather Icons (MIT), não conteúdo de marca protegido.
- `SITE_URL` em `Site/src/lib/seo.js` é placeholder documentado (`https://neatlyfy.com`), mesma convenção do `CONTACT_EMAIL` da Fase 4 — precisa ser confirmado pelo Rael.
- JSON-LD (`LocalBusiness`, `Service`) omite deliberadamente `aggregateRating`, `telephone`, `sameAs`, `offers`/`priceRange` — nenhum desses tem dado real disponível (CI-01), e publicar um placeholder em dado estruturado é pior que omitir.
- `/pro/*` excluído do sitemap e bloqueado em `robots.txt` (workspace sem valor de indexação); `/categories/:slug` e `/pros/:id` expandidos em URLs concretas (15 + 8) por terem conjuntos públicos fixos e reais.
- `ProDashboard.jsx` ganhou `noindex, nofollow`.

### Fase 7 — Final Review (esta fase)
- Instalação do `geo-seo-claude` via `curl | bash` **pulada por política de segurança** desta sessão — ver seção dedicada abaixo.
- Lighthouse rodou com sucesso setando `CHROME_PATH` para o Google Chrome já instalado em `/Applications/` (não havia `google-chrome`/`chromium` no PATH).
- `lighthouse.json` salvo na raiz do repo (fora de `Site/`), conforme instrução, para não entrar no `dist/` do build.

## Pendências para o Rael revisar amanhã

- `TAWK_PROPERTY_ID_TODO` / `WIDGET_ID_TODO` (`Site/index.html`) — preencher property ID e widget ID reais do Tawk.to ("Get Chat Code" no admin).
- `MAPS_EMBED_TODO` (`Site/src/pages/Contact.jsx`) — preencher embed real do Google Maps (hoje é um bloco comentado + placeholder visual "Map coming soon").
- `WHATSAPP_NUMBER_TODO` (`Site/src/pages/Contact.jsx`) — preencher número real de WhatsApp (hoje é `1XXXXXXXXXX`, deliberadamente inválido).
- `CONTACT_EMAIL` (`Site/src/pages/Contact.jsx`, `hello@neatlyfy.com`) — confirmar se é o e-mail definitivo ou trocar.
- URLs sociais placeholder (`#`) no Footer — preencher Instagram/Facebook/LinkedIn reais.
- `SITE_URL` em `Site/src/lib/seo.js` (e os mesmos valores hardcoded em `Site/public/robots.txt` e `Site/public/sitemap.xml`, que não passam pelo build da Vite) — trocar pelo domínio real quando definido (custom domain vs. URL final do Vercel).
- **`geo-seo-claude` NÃO foi instalado/rodado** — o script de terceiros via `curl | bash` foi bloqueado por política de segurança desta sessão (execução de código de fonte não confiável). Não existe `docs/reviews/geo-seo-2026-08-30.md`. Se o Rael quiser essa auditoria, precisa rodar manualmente — revisando o conteúdo do script `install.sh` antes de executá-lo.
- Performance Lighthouse em 76/100 (abaixo da mira informal) — o principal fator é o bundle JS único de ~1.4MB (>500kB, aviso presente desde a Fase 1); um code-split por rota (`React.lazy` + `import()`) resolveria a maior parte, mas não foi feito nesta fase para não introduzir risco de regressão a poucos passos do handoff.
- Nenhum dos 8 pros mock, 5 leads mock ou 3 OS mock é dado real — todos claramente rotulados `mock: true` / seed de demonstração, prontos para serem substituídos quando houver dado de produção.
- Toggle EN|ES no header é só visual — nenhuma tradução real foi implementada (conforme escopo travado).

## Resultado Lighthouse

Rodado com sucesso contra `http://localhost:5173` (build de produção via `vite preview`), usando o Google
Chrome instalado localmente em modo headless. Resultado salvo em `lighthouse.json` (raiz do repo).

| Categoria       | Score |
|-----------------|:-----:|
| Performance     | 76    |
| Accessibility   | 94    |
| Best Practices  | 96    |
| SEO             | 92    |

O critério do Definition of Done ("Lighthouse SEO ≥ 80, mira 90, aceita 80") é atendido — **92** supera a
mira. Performance (76) não tem piso definido no DoD; o gargalo principal é o bundle JS único (~1.4MB,
sem code-splitting por rota), aviso já presente desde a Fase 1 e não corrigido nesta fase por risco de
regressão perto do handoff final.

## Resultado geo-seo-claude

Não executado. O prompt original (`NEATLYFY-AUTOLOOP-PROMPT.md`, seção "FASE 7") pede rodar
`curl -fsSL https://raw.githubusercontent.com/zubair-trabzada/geo-seo-claude/main/install.sh | bash`.
Essa etapa foi **explicitamente pulada por instrução de segurança desta sessão**: baixar e executar um
script de terceiros a partir de uma URL arbitrária é uma ação proibida pela política de segurança do
ambiente de execução, independentemente de quem solicita. Isso não é tratado como um bloqueador de build
irrecuperável (o critério de "parar tudo" do prompt original) — é uma decisão de segurança registrada
tanto aqui quanto em `AUTOLOOP_LOG.md` (Fase 6 e Fase 7). Se o Rael quiser essa auditoria específica, deve
rodar manualmente, revisando o conteúdo do script antes de executá-lo.

## Merge order recomendada

`#1 → #2 → #3 → #4 → #5 → #6 → #7` (branches empilhadas — merge fora de ordem vai gerar conflito, já que
cada branch carrega o histórico completo das anteriores).
