# Neatlyfy Sprint 2 — UX + Client Area + Bug Fixes — Relatório Final

Data: 2026-08-30
Branch: `feat/sprint-2-ux-client` (a partir de `main`)

## O que foi feito

### T1 — Bug de reload na navbar (CAUSA RAIZ REAL)

**Correção de diagnóstico.** A primeira versão desta sprint assumiu a hipótese sugerida no prompt
(`React.lazy` + `Suspense` sem retry em falha de chunk). Essa hipótese estava **errada** e foi descartada
depois que o erro real do console foi analisado.

Erro reportado em produção:
```
Uncaught TypeError: l is not a function
    at Wc (index-sk5aeXnH.js:9:91917)
```

Rastreado via sourcemap para `react-dom-client.production.js:8614` → `destroy_()`, dentro de
`commitHookEffectListUnmount`. Ou seja: o React estava chamando o **cleanup de um `useEffect`** que não
era uma função.

**Causa raiz** — `Site/src/App.jsx`, presente desde o commit inicial `cc1c7ba` (ou seja: bug pré-existente
em `main`/produção, não introduzido por esta sprint):

```jsx
useEffect(() => window.scrollTo(0, 0), [pathname]);   // arrow sem chaves = return implícito
```

O React 19 mudou o contrato: `commitHookEffectListUnmount` agora só verifica `if (void 0 !== destroy)` e
chama `destroy_()` **sem checar `typeof === "function"`** (o guard existia no React 18). Então qualquer
valor não-`undefined` retornado por um `useEffect` vira "cleanup" e explode no unmount.

`window.scrollTo()` nativo retorna `undefined`, então isso funcionava por sorte. Mas basta qualquer coisa
embrulhar `window.scrollTo` e retornar um valor (extensão de browser, polyfill de smooth-scroll, widget
injetado) para que **toda navegação client-side** dispare o erro na commit phase e apague a árvore React
inteira → tela branca até recarregar. Isso explica exatamente o sintoma relatado ("toda vez que entro numa
página tenho que recarregar"), e também por que ele não aparecia em todo browser.

**Fix** (uma linha, em `App.jsx`): corpo de bloco no effect, para que ele não retorne nada.

```jsx
useEffect(() => {
  window.scrollTo(0, 0);
}, [pathname]);
```

**Reprodução e verificação.** O bug foi reproduzido localmente no build de produção embrulhando
`window.scrollTo` para retornar `true` — o erro resultante bateu com o do usuário na mensagem
(`l is not a function`), na função (`Wc`) e nas colunas exatas do stack (`109044`, `111861`), com tela
branca. Após o fix, sob a mesma condição, 4 navegações consecutivas renderizaram normalmente e o console
ficou sem nenhum erro.

**Sobre o `ChunkErrorBoundary.jsx`**: foi mantido porque a T1 do prompt pedia explicitamente esse arquivo,
e porque falha de fetch de chunk após um deploy novo é um modo de falha real em apps com code-splitting.
Mas fica registrado que ele **não é** o que corrige este bug, e nunca foi. Se quiser enxugar o código, ele
pode ser removido sem afetar a correção acima.

### T2 — Navbar: Dashboard + Sign in
`Dashboard` adicionado a `NAV_LINKS` com destaque teal + badge "PRO" (desktop e mobile). Botão "Sign in"
(→ `/login`, outline) adicionado ao lado de "Post a job". No menu mobile, "Pro dashboard" foi substituído
por "Sign in" no bloco de CTAs (já que "Dashboard" agora aparece na própria lista de links, evitando
duplicação).

### T3 — `/login`
Página nova, sem Navbar/Footer (mesmo padrão do `/request`), dois cards ("I'm a Service Pro" → `/pro`,
"I'm a Customer" → `/client`), sem formulário, sem campos de email/senha — clicar entra direto, conforme
"sem autenticação real". SEO com `noindex`.

### T4 — `/client`
Lê `neatlyfy:contact` e `neatlyfy:request` do localStorage. Sem pedido salvo → estado vazio honesto ("Get
quotes faster" + CTA para `/request`). Com pedido → card "Awaiting pros", serviços acumulados, "Quotes
received: 0" (placeholder honesto, nunca inventado), botões "Message a specialist" (abre Tawk) e "Edit
request" (→ `/request?category=cleaning`). "Past projects" com 2 itens estáticos marcados
`mock: true` em comentário (não visível ao usuário). Seção "How it works" com link para `/about`.

### T5 — `/categories`
Barra de tabs acima do grid: "All" sempre com visual selecionado, "Cleaning" linkável, as outras 15 como
pills desabilitadas com badge "Soon". Scroll horizontal no mobile via a classe utilitária já existente
`.scroll-row`.

### T6 — `/categories/cleaning`
Preços removidos de toda a grade de serviços (mantido nome + descrição). Botão "Build your cleaning
package" adicionado logo abaixo da grade, antes da seção de pros. Todas as CTAs da página (hero, cards de
serviço, banda final) agora apontam para `/request?category=cleaning`. O único link genérico para
`/request` que resta no HTML desta rota é o CTA global "Post a job" da Navbar — fora do escopo desta task
(é compartilhado por todas as páginas do site).

### T7 — `/request` (redesenho)
- Novo Step 0 "Contact" (nome + telefone, validação: nome não vazio, telefone ≥ 10 dígitos após strip de
  não-numéricos). Salvo em `neatlyfy:contact` assim que o usuário avança do step (não só no fim do wizard).
- Wizard agora tem 5 steps: Contact → Service → Location → Timing → Details.
- `?category=cleaning` na URL pré-seleciona a categoria e pula o grid de categorias — o step de serviço
  abre direto em "Build your cleaning package" com os 14 serviços de limpeza.
- Serviços de limpeza viraram checkboxes acumulativos (antes era seleção única); a rail lateral mostra
  "Cleaning · N services".
- Step final mostra resumo + botão "Send to our team". Tela de confirmação: "Your request has been sent! A
  specialist will contact you within 2 hours." + link "Chat with a specialist" (Tawk) + "Back to home".
- Botão "Talk to a Specialist" no canto superior direito do wizard (abre Tawk via `window.Tawk_API.toggle()`,
  helper compartilhado em `Site/src/lib/tawk.js`).
- Painel: `min-h-screen` → `min-h-[600px] max-h-screen overflow-auto`; aside com `max-h-screen overflow-hidden`.

### T8 — `/become-a-pro`
Campo "Phone number" (tel) adicionado após o email, com asterisco visual e placeholder
`+1 (305) 000-0000`. Sem validação de backend (apenas `required` nativo do HTML, mesmo padrão dos outros
campos obrigatórios do formulário).

### T9 — Remoção de " — "
`grep -rn " — " Site/src/` mapeado antes de editar. Todas as ocorrências em texto visível ao usuário
(headings, parágrafos, `<Seo description>`, `<Seo title>`, toasts, dados renderizados como texto) foram
reescritas — usando ponto final, vírgula, dois-pontos ou parênteses conforme o caso. Comentários de código
(`//` e `{/* */}`) foram deixados intocados, como pedido. Um `aria-label` (não visível, só para leitores de
tela) também foi deixado como está.

### T10 — Catalog como sub-página
Sub-nav "Overview | Catalog | Pros" adicionado dentro de `/categories/cleaning`, logo abaixo do hero. Não
adicionado à navbar principal (é sub-página, não item de topo).

### T11 — ERP sem barreira
Confirmado: não existe nenhum `useEffect`/redirect de auth em `/pro` ou em qualquer rota `/pro/*` (grep por
"login" no código-fonte não retornou nada antes desta sprint). Link "Pro Area" adicionado ao footer, ao lado
do tagline da marca.

## Decisões tomadas

- **Schema do request** (`neatlyfy:request`) migrado de `serviceSlug`/`serviceName` (string única) para
  `serviceSlugs`/`serviceNames` (array), para suportar a seleção acumulativa. `/client` foi escrito para ler
  o novo formato.
- **Botão "See matching pros"** removido da tela de confirmação do wizard — a nova cópia ("A specialist will
  contact you within 2 hours") é focada em contato humano/Tawk, não em levar o usuário para `/pros`. Nada
  mais no app dependia desse botão.
- **Badge "Awaiting pros"** reaproveita o token de cor `warning` já usado nos badges de status do ERP
  (`StatusBadge.jsx`), em vez de introduzir uma cor `amber` nova fora do design system.
- **Preço "Driveways, decks, siding — like new"** (`cleaningServices.js`) virou "Driveways, decks, and
  siding, restored like new" — pequeno ajuste de gramática ao remover o em-dash (faltava o "and").
- Criado `Site/src/lib/tawk.js` como helper único para abrir o chat (`/request` e `/client` usam o mesmo).

## O que ficou de fora e por quê

- **Toggle de idioma EN/ES continua 100% visual** — fora do escopo (default travado no prompt).
- **`ChunkErrorBoundary` não foi testado com falha real de rede** — em dev o Vite serve os módulos
  diretamente (sem hashes de produção), então o cenário de "chunk 404 após deploy novo" só é reproduzível em
  produção. A lógica foi revisada por leitura de código e cobre os padrões de erro conhecidos do Vite/rollup;
  recomenda-se observar o comportamento no primeiro deploy real.
- **`.claude/launch.json`** foi criado para testar localmente neste ambiente e removido antes do commit —
  não faz parte do escopo da sprint.

## Verificação

- `npm run build` — sem erros nem warnings.
- `npm run lint` (oxlint) — sem warnings.
- Testado manualmente no navegador: navegação da navbar (`/`, `/categories`, `/pros`, `/about`, `/pro`,
  `/login`, `/client`) sem reload; `/login` com os dois cards funcionando; `/client` no estado vazio e,
  depois de completar `/request`, no estado com pedido ativo; fluxo completo de `/request` (genérico e via
  `?category=cleaning`, incluindo seleção acumulativa de serviços); `/categories` com tabs e badges SOON;
  `/categories/cleaning` sem preços e com "Build your cleaning package"; campo de telefone em
  `/become-a-pro`. Nenhum erro no console em nenhuma dessas telas.
- Lighthouse não foi executado neste ambiente (sem Chrome headless disponível para o CLI); as mudanças são
  todas client-side/CSS, sem novas imagens, fontes ou scripts de terceiros além do Tawk já existente, então
  não há motivo estrutural para regressão de Performance/SEO/A11y — mas a checagem formal do Definition of
  Done fica pendente para o Rael rodar com as ferramentas de CI/Vercel.
