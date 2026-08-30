# Auto-loop Log

Append-only. One entry per decision, assumption, or out-of-plan install made while executing the auto-loop.

---

## Fase 1 — Foundation — 2026-08-30

```
// ASSUMPTION 2026-08-30: O prompt original diz "git checkout main && git pull" entre fases,
// mas como cada fase depende visualmente do trabalho da fase anterior (ex: Fase 2 usa Navbar/Footer/rotas
// da Fase 1), e nenhuma fase faz merge em main, as branches serão EMPILHADAS: cada fase nasce da PONTA
// da branch da fase anterior (feat/foundation -> feat/home-cleaning -> feat/marketplace-flow -> ...),
// não de main. Cada PR continua com --base main (diff cumulativo), pra cada preview Vercel ter o app
// completo até aquele ponto, conforme exige o Definition of Done ("17 rotas navegáveis em cada preview").
```

- **react-helmet-async**: o prompt pede `^2.x` implicitamente (nenhuma versão travada). `2.0.5` declara peer `react@^16 || ^17 || ^18` e conflita com `react@19.2.8` já presente no scaffold (`npm install` falhou com `ERESOLVE`). Instalado `react-helmet-async@^3.0.0` em vez disso — é a versão que já declara peer `^19.0.0`. Nenhuma API muda para o uso planejado (provider + `<Helmet>`), então não há impacto na Fase 6.
- **recharts**: mesma lógica. `2.15.x` é a versão "de prateleira" mas o pacote já está descontinuado (`npm warn deprecated recharts@2.15.4: 1.x and 2.x branches are no longer active`) e ainda funcionava com React 19 só por acaso. Instalado `recharts@^3.10.1` (major atual, peer `react@^19.0.0` suportado oficialmente) para não entrar na Fase 5 com uma lib fora de manutenção.
- **npm audit**: `npm install` reportou 1 vulnerabilidade "high" em `nanoid` (transitiva, via toolchain, não relacionada aos pacotes acima). Rodado `npm audit fix` (sem `--force`) — resolveu para 0 vulnerabilidades sem downgrade de nenhuma dependência direta.
- **Assets de marca no build**: `brand/` fica na raiz do repo (fora de `Site/`), mas o Vite só serve arquivos estáticos de `Site/public/`. Copiado (não movido) `neatlyfy-logo.svg`, `neatlyfy-logo-inverse.svg`, `favicon.svg`, `neatlyfy-mark.svg` e `neatlyfy-mark-inverse.svg` para `Site/public/brand/` para que `/brand/*.svg` resolva em dev e no build de produção. `brand/neatlyfy-logo.svg` continua sendo a fonte única — o arquivo em `Site/public/` é uma cópia de build, não uma versão alternativa.
- **`Site/index.html`**: removida a tag `<link rel="apple-touch-icon" href="/brand/png/apple-touch-icon-180.png" />` que já existia no scaffold — esse PNG nunca existiu no repo (só há SVGs em `brand/`), então a tag só gerava um 404 morto. Título, description, viewport e favicon (`/brand/favicon.svg`) já estavam corretos e foram mantidos.
- **`pros.js` / `reviews.js`**: `spec/seed-data.json` só tem 1 pro de cleaning (Sofia Reyes) porque seu foco são as 6 telas de mockup aprovadas (majoritariamente non-cleaning: painting, plumbing, electrical). O escopo da Fase 1 pede explicitamente 6–10 pros mock cobrindo os 14 serviços de cleaning. Criados 8 pros mock (incluindo a Sofia Reyes canônica do seed-data, mesmo bairro/mesmo negócio) cobrindo as 14 sub-categorias de cleaning, todos com `mock: true`, bairros vindos de `spec/seed-data.json market.neighborhoods`, avatares via `ui-avatars.com` (iniciais geradas, não fotos de ninguém). Ratings/contagens por pro seguem o mesmo padrão já usado em `spec/seed-data.json` (números mock rotulados `mock: true` são aceitos por pro — é o agregado site-wide, ex. "184 pros", que é bloqueado por CI-01 até existir dado real).
- **React Router**: reescrito `App.jsx` para usar uma rota de layout aninhada (`<Route element={<Layout />}>` com `<Outlet />`) em vez do padrão `Shell` anterior que envolvia cada rota manualmente. `/request` fica fora do Layout (sem Navbar/Footer, conforme composition-map.md). `/categories/:slug` convive com `/categories/cleaning` sem conflito: React Router v6/v7 rankeia segmentos estáticos acima de dinâmicos automaticamente, então a ordem de declaração não importa.
- **Verificação de build**: além de `npm run build` (passou limpo, sem warnings), rodei `npm run preview` local e chequei as 17 rotas com `curl` (todas 200) e visualmente via browser tool (desktop + mobile 375px, incluindo o drawer do menu mobile). Nenhum erro de console.
