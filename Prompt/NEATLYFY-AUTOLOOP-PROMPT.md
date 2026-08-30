# Neatlyfy — AUTO-LOOP (fire-and-forget)

**Data:** 2026-08-30
**Repo:** https://github.com/totum-sites/Neatlyfy
**Modo:** AUTÔNOMO. Execute as 7 fases em sequência sem parar. Não peça aprovação. Use os defaults abaixo. Só pare em bloqueador crítico irrecuperável.

---

## 0. MODO DE OPERAÇÃO — leia com atenção

Você é o Claude Code local. Sua tarefa é executar **do início ao fim** um MVP visual do Neatlyfy, sem intervenção humana até terminar.

### Regra de ouro
- **NÃO PEÇA APROVAÇÃO** entre fases. Termina uma → commita → pusha → começa a próxima imediatamente.
- **NÃO PARE** por dúvida de produto. Use o default documentado. Se não houver default, escolha o mais conservador e registre em `AUTOLOOP_LOG.md` com `// ASSUMPTION 2026-08-30: X`.
- **SÓ PARE** se: (a) erro de build irrecuperável após 2 tentativas de fix; (b) credencial faltando pra push; (c) conflito de merge que exige humano.
- Se parar, escreva o motivo em `AUTOLOOP_BLOCKED.md` com stacktrace completo, faça commit desse arquivo, e encerre.

### Loop de execução
```
para cada fase F em [1..7]:
  1. cria branch feat/<nome-da-fase>
  2. lê AUTOLOOP_STATE.md pra ver o que já foi feito
  3. implementa TUDO da fase F
  4. roda `npm run build` — se falhar, tenta corrigir 2x, senão registra em AUTOLOOP_BLOCKED.md e PARA
  5. commita com msg "feat(<fase>): <resumo>"
  6. pusha `git push -u origin feat/<nome-da-fase>`
  7. abre PR via `gh pr create --fill --base main`
  8. atualiza AUTOLOOP_STATE.md marcando fase F como concluída, com link do PR
  9. faz `git checkout main && git pull` (não faz merge, deixa PRs abertos pro Rael revisar)
  10. começa fase F+1
```

Ao terminar as 7 fases, escreva `AUTOLOOP_REPORT.md` com: lista de PRs abertos, screenshots, decisões tomadas por default, assunções registradas, o que ficou pendente.

---

## 1. DEFAULTS TRAVADOS (não mude, não pergunte)

- **Naming de páginas:** `Home.jsx`, `Categories.jsx`… (descritivo, padrão React)
- **Chat widget:** **Tawk.to** (free tier ilimitado). Embed script no `index.html`. Usa property ID placeholder `TAWK_PROPERTY_ID_TODO` — Rael preenche depois.
- **Fotos:** Unsplash com attribution no footer. Estilo realista documental.
- **Copy:** 100% EN. Toggle EN|ES visual no header (sem tradução real ainda).
- **Charts:** `recharts` (mais leve que chart.js).
- **State ERP:** localStorage puro, prefixo `neatlyfy:`.
- **Merge:** NÃO merge nada em `main`. Deixa todos os PRs abertos pro Rael revisar amanhã.

---

## 2. CONTEXTO OBRIGATÓRIO — leia antes de começar

Nesta ordem:
1. `README.md`
2. `spec/composition-map.md`
3. `spec/design-tokens.json` — **fonte da verdade** de cores/tipografia
4. `spec/seed-data.json`
5. `spec/responsive-spec.yaml`
6. `Site/` — código atual (Vite + React)

Se `neatlyfy-build-prompts.md` divergir de `spec/design-tokens.json`, **tokens vencem**.

### Regras duras (violação = para tudo)
- Não commitar `.env`, `node_modules`, `dist`, `.vercel`
- Nunca `git push --force`, `git reset --hard`, `rm -rf` sem confirmação
- Logo: `brand/neatlyfy-logo.svg` apenas
- Nunca inventar dado (ratings, contagens, testimonials) — placeholder honesto tipo "Building our community"

---

## 3. ESCOPO — AGORA vs DEPOIS

### AGORA (17 rotas)

| Rota | Componente |
|---|---|
| `/` | Home |
| `/categories` | Categories |
| `/categories/cleaning` | CategoryDetail |
| `/categories/:slug` | CategorySoon |
| `/request` | RequestWizard |
| `/pros` | ProsList |
| `/pros/:id` | ProProfile |
| `/become-a-pro` | BecomeAPro |
| `/about` | About |
| `/contact` | Contact |
| `/catalog/cleaning` | Catalog |
| `/pro` | ProDashboard |
| `/pro/leads` | ProInbox |
| `/pro/orders` | ProOrders |
| `/pro/orders/new` | OrderNew |
| `/pro/orders/:id` | OrderDetail |
| `/pro/premium` | ProPremium |

### DEPOIS (não fazer)
Auth real, Supabase, Stripe, notificações, admin, auto-post social, chat IA custom, iMessage, background check real, prova social real, reorg repo.

---

## 4. DADOS SEED

### `Site/src/data/cleaningServices.js`
```js
export const cleaningServices = [
  { slug: "window-cleaning",         name: "Window Cleaning",         short: "Streak-free windows, inside and out",        priceFrom: 85,  unit: "job" },
  { slug: "solar-panel-cleaning",    name: "Solar Panel Cleaning",    short: "Restore full efficiency to your solar array", priceFrom: 180, unit: "job" },
  { slug: "gutter-cleaning",         name: "Gutter Cleaning",         short: "Prevent water damage before the next storm",  priceFrom: 120, unit: "job" },
  { slug: "floor-cleaning",          name: "Floor Cleaning",          short: "Deep clean for hardwood, tile, and stone",    priceFrom: 65,  unit: "hr" },
  { slug: "commercial-cleaning",     name: "Commercial Cleaning",     short: "Reliable janitorial for offices and retail",  priceFrom: 45,  unit: "hr" },
  { slug: "residential-cleaning",    name: "Residential Cleaning",    short: "Standard, deep, and move-in/out cleaning",    priceFrom: 55,  unit: "hr" },
  { slug: "short-term-rental",       name: "Short-Term Rental Cleaning", short: "Turnover-ready in hours for Airbnb hosts", priceFrom: 95,  unit: "job" },
  { slug: "garage-cleaning",         name: "Garage Cleaning",         short: "From clutter to organized in one visit",       priceFrom: 150, unit: "job" },
  { slug: "basement-cleaning",       name: "Basement Cleaning",       short: "Declutter, sanitize, and moisture check",      priceFrom: 175, unit: "job" },
  { slug: "attic-cleaning",          name: "Attic Cleaning",          short: "Clear, sanitize, and inspect for pests",       priceFrom: 165, unit: "job" },
  { slug: "pressure-washing",        name: "Pressure Washing",        short: "Driveways, decks, siding — like new",           priceFrom: 200, unit: "job" },
  { slug: "junk-removal",            name: "Junk Removal",            short: "Haul away what you no longer need",             priceFrom: 140, unit: "load" },
  { slug: "water-damage-cleanup",    name: "Water Damage Cleanup",    short: "24/7 emergency response and drying",            priceFrom: 350, unit: "job" },
  { slug: "management",              name: "Property Management",     short: "Ongoing cleaning contracts for property managers", priceFrom: null, unit: "custom" },
];
```

### `Site/src/data/categories.js`
```js
export const categories = [
  { slug: "cleaning",          name: "Cleaning",          icon: "Sparkles",   status: "active" },
  { slug: "plumbing",          name: "Plumbing",          icon: "Wrench",     status: "soon" },
  { slug: "electrical",        name: "Electrical",        icon: "Zap",        status: "soon" },
  { slug: "moving",            name: "Moving",            icon: "Truck",      status: "soon" },
  { slug: "painting",          name: "Painting",          icon: "Paintbrush", status: "soon" },
  { slug: "landscaping",       name: "Landscaping",       icon: "Trees",      status: "soon" },
  { slug: "hvac",              name: "HVAC",              icon: "Wind",       status: "soon" },
  { slug: "handyman",          name: "Handyman",          icon: "Hammer",     status: "soon" },
  { slug: "carpentry",         name: "Carpentry",         icon: "Ruler",      status: "soon" },
  { slug: "roofing",           name: "Roofing",           icon: "Home",       status: "soon" },
  { slug: "pest-control",      name: "Pest Control",      icon: "Bug",        status: "soon" },
  { slug: "appliance-repair",  name: "Appliance Repair",  icon: "Cog",        status: "soon" },
  { slug: "interior-design",   name: "Interior Design",   icon: "Palette",    status: "soon" },
  { slug: "photography",       name: "Photography",       icon: "Camera",     status: "soon" },
  { slug: "tutoring",          name: "Tutoring",          icon: "BookOpen",   status: "soon" },
  { slug: "pet-care",          name: "Pet Care",          icon: "PawPrint",   status: "soon" },
];
```

---

## 5. FASES (executa em sequência, sem pausa entre elas)

### FASE 1 — Foundation → `feat/foundation`
- Tailwind config com tokens de `spec/design-tokens.json`
- Install: `react-router-dom`, `lucide-react`, `react-helmet-async`, `recharts`
- `Site/src/components/shared/`: `Navbar.jsx`, `Footer.jsx`, `Layout.jsx`, `Container.jsx`, `Button.jsx`, `Card.jsx`
- `Site/src/data/`: `cleaningServices.js`, `categories.js`, `pros.js`, `reviews.js`
- `Site/src/lib/localStorage.js`: helpers `get/set/remove/list` com prefixo `neatlyfy:`
- React Router com todas as 17 rotas (páginas placeholder)
- Meta tags base em `index.html`
- `npm run build` → commit → push → PR

### FASE 2 — Home + Cleaning → `feat/home-cleaning`
- `Home.jsx` completa (composition-map)
- `CategoryDetail.jsx` para `/categories/cleaning`
- `CategorySoon.jsx` template para `/categories/:slug`
- Fotos Unsplash keywords: `cleaning service`, `residential cleaner`, `commercial cleaning`
- Testa mobile (375px) e desktop (1440px)
- Build → commit → push → PR

### FASE 3 — Marketplace flow → `feat/marketplace-flow`
- `Categories.jsx` (grid 16)
- `RequestWizard.jsx` (4 steps, useState local)
- `ProsList.jsx` (cards + filtros visuais)
- `ProProfile.jsx` (perfil + reviews mock)
- `BecomeAPro.jsx` (landing + form visual)
- Build → commit → push → PR

### FASE 4 — Institutional → `feat/institutional`
- `About.jsx`
- `Contact.jsx` (form + `wa.me/` link + Google Maps embed com placeholder `MAPS_EMBED_TODO`)
- `Catalog.jsx` para `/catalog/cleaning`
- Build → commit → push → PR

### FASE 5 — ERP visual → `feat/erp-visual`
- `ProDashboard.jsx` (métricas mock + gráfico recharts)
- `ProInbox.jsx` (lista de leads, filtro por status)
- `ProOrders.jsx` (tabela lida do localStorage)
- `OrderNew.jsx` (form cria e salva)
- `OrderDetail.jsx` (ver/editar/deletar)
- `ProPremium.jsx` (landing upgrade)
- **Seed inicial:** no primeiro load, se `localStorage.getItem('neatlyfy:seeded') !== '1'`, popular com 5 leads mock + 3 OS mock e setar flag
- Toast de confirmação em criar/editar/deletar (usar `sonner` ou `react-hot-toast`)
- Build → commit → push → PR

### FASE 6 — SEO + Chat + Social → `feat/seo-chat-social`
- `react-helmet-async` provider no `main.jsx`
- Meta dinâmicas por rota
- `public/robots.txt` + `public/sitemap.xml`
- Schema.org LocalBusiness (Home) + Service (CategoryDetail) inline JSON-LD
- OG tags (image, title, description) por rota
- **Tawk.to widget:** script no `index.html` com placeholder `TAWK_PROPERTY_ID_TODO`
- Footer: ícones sociais (Instagram, Facebook, LinkedIn) — URLs placeholder `#`
- Google Maps embed no Contact com placeholder
- Build → commit → push → PR

### FASE 7 — Final Review → `chore/final-review`
- Install geo-seo-claude:
  ```bash
  curl -fsSL https://raw.githubusercontent.com/zubair-trabzada/geo-seo-claude/main/install.sh | bash
  ```
- Rodar skill, salvar output em `docs/reviews/geo-seo-2026-08-30.md`
- Corrigir top 3 achados críticos automaticamente (só os inequívocos; ambíguos vão pro relatório)
- Rodar Lighthouse via `npx lighthouse http://localhost:5173 --output json --output-path=./lighthouse.json --chrome-flags="--headless"` — salvar resumo
- `npm run build` final
- Criar tag `v0.1.0-mvp-visual`
- Commit `AUTOLOOP_STATE.md`, `AUTOLOOP_LOG.md`, `AUTOLOOP_REPORT.md`
- push da tag: `git push origin v0.1.0-mvp-visual`
- PR final

---

## 6. ARQUIVOS DE ESTADO (você mantém, para rastreio)

### `AUTOLOOP_STATE.md` (raiz do repo, atualiza após cada fase)
```md
# Auto-loop State

- [x] Fase 1 — Foundation — PR #NN — 2026-08-30 HH:MM
- [ ] Fase 2 — Home + Cleaning
...
```

### `AUTOLOOP_LOG.md` (raiz do repo, append-only)
Toda decisão tomada por default, toda assunção, toda instalação de package fora do previsto, todo warning ignorado.

### `AUTOLOOP_REPORT.md` (raiz do repo, escreve NO FINAL)
- Lista de PRs abertos com links
- Screenshots por fase (paths dentro do repo)
- Defaults aplicados
- Assunções registradas
- Pendências pro Rael revisar amanhã (ex: `TAWK_PROPERTY_ID_TODO`, `MAPS_EMBED_TODO`, decisão sobre chat widget, revisão de copy EN, etc.)
- Resultado Lighthouse
- Resultado geo-seo-claude (link pro doc)

### `AUTOLOOP_BLOCKED.md` (SÓ se parar)
- Fase em que travou
- Comando exato que falhou
- Stacktrace completo
- 2 tentativas de fix que fez e por que não funcionaram

---

## 7. CONVENÇÕES

- Páginas: `Site/src/pages/Home.jsx`, `Site/src/pages/Categories.jsx`, etc.
- Componentes: `Site/src/components/<domain>/<Component>.jsx`
- Estilos: Tailwind puro. Zero CSS custom exceto tokens globais em `index.css`.
- Ícones: Lucide React apenas.
- Datas: `Intl.DateTimeFormat` com `en-US`.
- Moeda: `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })`.
- Commits: `feat(<fase>): <resumo>` ou `chore(<fase>): <resumo>`.

---

## 8. DEFINITION OF DONE

Ao final você deve ter:
- 7 PRs abertos em `github.com/totum-sites/Neatlyfy` (nenhum mergeado)
- 17 rotas navegáveis em cada preview Vercel
- Cleaning hero populada com 14 subserviços
- 15 outras categorias como "soon"
- ERP funciona com localStorage (criar, ver, editar, deletar OS)
- Lighthouse SEO ≥ 80 (mira 90, aceita 80)
- geo-seo-claude report em `docs/reviews/`
- `AUTOLOOP_STATE.md` com todas as fases marcadas
- `AUTOLOOP_REPORT.md` completo
- Tag `v0.1.0-mvp-visual` criada

---

## 9. COMO O RAEL VAI REVISAR AMANHÃ

Ele vai:
1. Ler `AUTOLOOP_REPORT.md`
2. Abrir cada PR e ver o preview Vercel
3. Merge dos que aprovar, comentar nos que quer ajuste
4. Preencher `TAWK_PROPERTY_ID_TODO`, `MAPS_EMBED_TODO`, URLs sociais
5. Você recebe as instruções dele e faz ajustes

---

**COMECE AGORA PELA FASE 1. NÃO CONFIRME. NÃO PERGUNTE. EXECUTE.**
