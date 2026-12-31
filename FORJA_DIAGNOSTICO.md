# Neatlyfy: diagnóstico Forja e proposta de melhorias

**Data:** 2026-12-31
**Trilha:** `[adequar]` (POP-014-B), etapa de baseline e diagnóstico
**Commit analisado:** `572fdb9` (igual a `origin/main` e igual ao que está em produção)
**Escopo desta entrega:** somente diagnóstico e proposta. Nenhuma linha de código do site foi alterada. O único arquivo novo é este relatório.
**Portão:** parado aqui. Nada do plano da seção 10 começa sem o "pode ir" do Rael.

---

## 1. Resumo em uma página

O site está tecnicamente bem construído: lint e build passam, o design system é coerente, o contraste foi medido token a token, o code splitting já existe e a acessibilidade automática dá 98. O problema principal não é de código, é de **estado do produto**: um protótipo de apresentação está no ar, público e indexável, se comportando como produto real.

Os cinco pontos que mais importam, em ordem:

1. **Prova social fabricada em site público.** Perfis com nota, contagem de reviews, "jobs done", selo "Verified" e depoimentos com nome estão em `neatlyfy.grupototum.com`, com `robots.txt` liberando e sitemap listando os 8 perfis. O próprio repo tem um alerta (`alerta-prova-social.md`) dizendo que isso, público nos EUA, é infração da FTC por ocorrência.
2. **Três formulários prometem retorno e não enviam nada.** O wizard diz "Your request has been sent! A specialist will contact you within 2 hours" e dispara zero requisições de rede. Um visitante real deixa nome, telefone e endereço e ninguém recebe.
3. **Dado pessoal coletado sem política de privacidade, termos ou consentimento.** Não existe página de Privacy nem de Terms no site.
4. **Canais de contato que não chegam em ninguém do cliente.** WhatsApp aponta para `wa.me/1XXXXXXXXXX`, o e-mail é de um domínio que a Totum não controla, redes sociais são `#`, o chat cai na conta do Rael.
5. **`main` sem proteção e deploy automático a cada push.** Qualquer push direto em `main` vai para produção sem revisão e sem esperar o CI.

Recomendação: antes de qualquer melhoria de UI, fazer uma contenção de poucas horas (seção 10, Onda 0) e responder as três decisões da seção 11. Todo o resto depende delas.

---

## 2. Pré-voo de acessos

| Acesso | Para quê | Como testei | Resultado |
|---|---|---|---|
| Repositório (leitura) | Ler código e histórico | `git fetch origin main`, `git log` | OK. Local igual ao remoto em `572fdb9` |
| Repositório (escrita) | Entregar este relatório | Branch `claude/vigilant-turing-n8d0g4` | OK, só nessa branch |
| API do GitHub | PRs e proteção de branch | `gh api repos/.../branches/main` | OK |
| npm registry | Instalar dependências do projeto | `npm ci` | OK, 165 pacotes |
| Navegador headless | Screenshots e testes de fluxo | Playwright com Chromium pré-instalado | OK |
| Produção (leitura HTTP) | Confirmar o que está no ar | `curl` em `neatlyfy.grupototum.com` | OK, depois de liberar o host num ambiente novo chamado `neatlyfy` |
| Unsplash e ui-avatars | Renderizar as imagens reais | `curl` 200 | OK, mesmo ambiente |
| Tawk.to | Ver o widget de chat em cima do layout | Host bloqueado | **Sem acesso.** Itens ligados ao chat estão em "não verificado" |
| VPS, Coolify, GHCR | Estado do deploy | Não tentei | **Fora do alcance**, por regra. Substituído por evidência HTTP |
| Totum System | ID da task | Não tenho | **Pendente.** A Forja exige o ID em toda task técnica |

Ferramentas usadas fora do projeto, só na pasta temporária da sessão e sem tocar no repo: `axe-core` e `lighthouse`. Não rodei `gitleaks` nem Semgrep (não instalados). Fiz o equivalente possível com `git grep` e registrei como parcial.

---

## 3. Baseline (antes de mexer)

| Medida | Resultado | Limite Forja | Situação |
|---|---|---|---|
| `npm run lint` (oxlint) | sem erros | passar | OK |
| `npm run build` (Vite) | 2817 módulos, 0,9 s | passar | OK |
| Testes automatizados | não existem | regressão em bug de lógica | **Falta** |
| `npm audit` | 6 vulnerabilidades: 1 crítica, 3 altas, 2 moderadas | bloquear crítico e alto | **Reprova** |
| Lighthouse Performance (home, mobile, mediana de 3) | 85 (83, 85, 86) | 90 ou mais | **Reprova** |
| LCP | 3,9 s | abaixo de 2,5 s | **Reprova** |
| CLS | 0 | abaixo de 0,1 | OK |
| TBT | 130 ms | abaixo de 200 ms | OK |
| Lighthouse Accessibility | 98 | sem limite formal | OK |
| Lighthouse Best Practices | 96 | sem limite formal | OK |
| Lighthouse SEO | 92 | sem limite formal | OK |
| Secret scan (grep equivalente) | nenhum segredo no código | zero | OK (parcial, sem gitleaks) |
| Bundle | entrada 414 kB (129 kB gzip), dashboard 394 kB em chunk separado | sem limite | Observação |

Ressalva sobre o Lighthouse: rodou no build local com o Tawk bloqueado pela rede desta sessão. Em produção o chat carrega em todas as páginas, então o número real tende a ser pior. O `lighthouse.json` da raiz do repo (Performance 76) é anterior ao code splitting e está desatualizado.

Detalhe do `npm audit`: a crítica é do servidor de desenvolvimento do Vite e as altas do react-router são na maioria de cenário com SSR, que o site não usa. A exposição real em produção é baixa, mas o portão da Forja reprova do mesmo jeito. Todas têm correção por `npm audit fix`.

---

## 4. Fatos, hipóteses e não verificado

### Fatos (com prova mecânica)

| # | Fato | Prova |
|---|---|---|
| F1 | Produção roda exatamente o commit `572fdb9` | Hash dos assets no HTML servido (`index-CxvKPYQn.js`, `index-DgBZQciz.css`) igual ao do build local; `last-modified: 22 Dec 2026` |
| F2 | Produção passa pela Cloudflare e responde 200 em qualquer caminho | `curl`: `server: cloudflare`; `/rota-que-nao-existe` devolve 200 |
| F3 | Nenhum header de segurança em produção | `curl -D -`: sem HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy |
| F4 | `main` não tem proteção de branch | `gh api`: `"protected": false`, "Branch not protected" |
| F5 | Os 15 PRs do repo estão mergeados | `gh api .../pulls?state=all`: 1 a 15, todos `merged=true` |
| F6 | O envio do wizard não faz nenhuma requisição de rede | Playwright: lista de requisições vazia no clique de "Send to our team", desktop e mobile |
| F7 | Rota inexistente renderiza tela branca | Playwright: `body` com 0 caracteres, nenhum `h1` |
| F8 | Datas aparecem um dia antes em fuso dos EUA | `TZ=America/New_York node`: `2026-12-01` vira `Nov 30, 2026` e conta como novembro |
| F9 | 11 tipos de rota usam o título genérico, sem canonical | Varredura de 23 rotas, tabela na seção 7 |
| F10 | O site está indexável | `robots.txt` com `Allow: /`; sitemap com 37 URLs; nenhum `noindex` global |
| F11 | O drawer mobile não tem semântica nem teclado | Playwright: sem `role=dialog`, foco fica no botão de abrir, `Escape` não fecha, `body` continua rolando |
| F12 | Recarregar ou usar o Voltar do navegador perde o wizard | Playwright: reload no passo 3 volta ao passo 1 vazio; Voltar no passo 2 sai para `/` |

### Hipóteses (precisam de validação)

| # | Hipótese | Como validar |
|---|---|---|
| H1 | No mobile, o botão "Back" do wizard fica embaixo do launcher do Tawk. O `index.html` moveu o chat para o canto inferior esquerdo, mas a barra do wizard ainda reserva espaço no lado direito (`pr-20`) | Abrir `/request` num celular real, passo 2 |
| H2 | A performance real em produção é menor que 85 por causa do Tawk | Rodar Lighthouse contra a URL de produção de uma rede sem bloqueio |
| H3 | E-mails para `hello@neatlyfy.com` chegam a um terceiro | Consultar o WHOIS e o MX de `neatlyfy.com` |
| H4 | Os claims "background checked", "insured" e "licensed" não têm processo por trás hoje | Confirmar com o cliente se o processo existe |
| H5 | A versão antiga na Vercel ainda está no ar com conteúdo duplicado | Rael confere o painel da Vercel |

### Não verificado

| # | Item | Motivo |
|---|---|---|
| NV1 | Estado interno do deploy (Coolify, GHCR, health do container, SSL) | Fora do alcance por regra. Só a camada HTTP foi conferida |
| NV2 | Widget do Tawk sobre o layout | Host bloqueado nesta sessão |
| NV3 | Leitor de tela real (VoiceOver, NVDA) | Só análise automática com axe |
| NV4 | Semgrep e gitleaks | Não instalados. Pergunta no fim |
| NV5 | Contraste de texto sobre foto | O axe não mede sobre imagem. Avaliação visual apenas |
| NV6 | Conteúdo do commit local do Kleber (`7d97368`, Bay Area) | Não está no remoto, não tenho o patch |

---

## 5. Divergências com o contexto recebido

O arquivo de contexto do Kleber foi a base, mas quatro pontos dele não batem com o estado real:

1. **"Nenhum dos 7 PRs foi mergeado" está desatualizado.** Os 15 PRs estão mergeados (F5).
2. **"Bundle único de 1,4 MB" está desatualizado.** O PR 9 fez code splitting. Hoje a entrada tem 414 kB e o Performance subiu de 76 para 85. O gargalo agora é a imagem do hero, não o JavaScript.
3. **O remoto não está simplesmente "à frente" do local do Kleber: as duas pontas divergiram.** O commit `7d97368` ("update Bay Area facts and service area") só existe na máquina dele. No repo não há nenhuma ocorrência de "Bay Area". O site inteiro diz Miami. Isso vira a decisão 2 da seção 11.
4. **O `TODO_CLIENT_HANDOFF.md` está incompleto.** Lista 6 trocas de conta, mas não cita prova social fabricada, formulários sem destino, privacidade nem proteção do `main`, que pesam mais.

Concordo com a trilha `adequar` e com a ordem "diagnóstico antes de diff".

---

## 6. Achados críticos: risco de negócio e legal

### C1. Prova social fabricada em site público e indexável

- **O que está no ar:** em `/pros` e `/pros/:slug`, 8 pessoas inventadas com nota (5.0, 4.9...), contagem de reviews (211, 87...), "340 jobs done", "Pro since 2021", selo "Verified", 10 depoimentos com nome e inicial, e uma galeria "Recent work" com fotos de banco de imagem. Em `/client`, dois "Past projects" com estrelas, um deles de um pro ("Marco Diaz") que nem existe na base.
- **Por que é grave:** `alerta-prova-social.md`, do próprio repo, classifica exatamente esses itens como risco alto e diz que "no dia em que o site ficar público com esses números no ar, cada um deles vira uma infração autônoma da FTC". Esse dia já chegou (F1, F10). O alerta também pedia uma etiqueta "Prototype · sample data", que não foi implementada.
- **Contradição interna:** a página About afirma "We're not publishing a pro count, a rating average, or a testimonial wall yet. We don't have real ones", enquanto `/pros` publica as três coisas.
- **Proposta:** contenção imediata (Onda 0): `noindex` global, selo de protótipo visível, sitemap reduzido. Depois, decidir entre remover os números dos perfis de exemplo ou manter o site fechado até existirem pros reais.
- **Ressalva:** não sou advogado. O próprio alerta do repo recomenda revisão por advogado americano de publicidade antes de ir ao ar.

### C2. Formulários que prometem e não entregam

| Tela | O que promete | O que acontece |
|---|---|---|
| `/request` | "Your request has been sent! A specialist will contact you within 2 hours." | Grava no `localStorage` do visitante. Zero rede (F6) |
| `/become-a-pro` | "We'll review your application and run your background check within 48 hours. Keep an eye on your inbox." | Nada é enviado. O e-mail nem é obrigatório |
| `/categories/:slug` | "Thanks, we'll reach out here once plumbing opens up." | O e-mail é descartado |
| `/contact` | "nothing was actually sent" | A única tela honesta |

- **Impacto:** todo lead real é perdido e a marca quebra uma promessa com prazo no primeiro contato.
- **Proposta:** ou ligar os três formulários a um webhook (n8n para Kommo, que é o critério de pronto da Forja para captação), ou trocar o texto por uma confirmação honesta de demonstração. A escolha depende da decisão 1.

### C3. Dado pessoal sem base de privacidade

- O wizard coleta nome, telefone e endereço completo, e guarda em texto puro no `localStorage`. Não há Privacy Policy, Terms, aviso de consentimento nem texto de autorização de contato telefônico.
- O rodapé não tem nenhum link legal.
- Se o mercado for Bay Area (decisão 2), entra a CCPA.
- **Proposta:** páginas de Privacy e Terms, linha de consentimento no passo de contato, e não persistir endereço no navegador depois do envio.

### C4. Canais de contato que não chegam ao cliente

Já estão no `TODO_CLIENT_HANDOFF.md`, mas estão ativos em produção agora:

- WhatsApp: `wa.me/1XXXXXXXXXX`, apresentado como "Fastest way to reach us".
- E-mail: `hello@neatlyfy.com`, domínio não controlado (H3).
- Redes sociais: três ícones com `href="#"` que só rolam a página para o topo.
- Chat Tawk: conversas caem na conta do Rael.
- Horário de atendimento (segunda a sexta, 9am a 6pm ET): não confirmado com o cliente.

**Proposta:** enquanto o dado real não existir, esconder o canal em vez de exibir um quebrado.

### C5. `main` desprotegido com deploy automático

- `main` aceita push direto (F4). O workflow `deploy-vps.yml` publica a cada push em `main` e **não depende** do `ci.yml`: são workflows separados, então um push com lint quebrado vai para produção.
- Se os secrets do Coolify faltarem, o passo termina com `exit 0` e o deploy "passa" sem ter feito nada.
- Não há smoke test depois do deploy.
- **Proposta:** proteger `main` (PR obrigatório, CI verde), fazer o deploy depender do CI, e acrescentar um smoke test em `/healthz` e na home. Toca infra, então é tamanho G na Forja e precisa de aprovação antes.

### C6. Mercado indefinido: Miami ou Bay Area

- O código diz Miami em cerca de 15 lugares, e em pelo menos 5 deles "FL" está escrito à mão em vez de vir de `market.js` (wizard, perfil, lista de pros).
- O commit do Kleber fala em Bay Area e não está no remoto.
- **Proposta:** decidir (seção 11) e centralizar todo texto de mercado em `market.js`, para a troca ser de um arquivo só.

---

## 7. Bugs funcionais e SEO

### Bugs confirmados

| # | Bug | Onde | Tamanho |
|---|---|---|---|
| B1 | Rota inexistente dá tela branca (não existe rota `*`) | `App.jsx` | P |
| B2 | Datas um dia antes nos EUA. `new Date("AAAA-MM-DD")` é lido como UTC. Afeta datas do ERP, o mês do faturamento e o `min` do seletor de data do wizard, que à noite nos EUA já bloqueia o dia de hoje | `lib/format.js`, `ProDashboard.jsx`, `erpSeed.js`, `RequestWizard.jsx:775` | P |
| B3 | O card "Your request" em `/pros` nunca mostra os serviços: lê `request.serviceName`, mas o wizard grava `serviceNames` | `ProsList.jsx:221` | P |
| B4 | "Edit request" abre o wizard vazio. Recarregar perde tudo. O Voltar do navegador sai do wizard | `RequestWizard.jsx` | M |
| B5 | A busca do hero descarta o texto digitado e só navega para `/request` | `Home.jsx:94` | P |
| B6 | O seletor EN/ES não faz nada além de trocar o negrito | `Navbar.jsx:40` | P |
| B7 | `/categories/qualquer-coisa` mostra "This category isn't live yet" em vez de 404 | `CategorySoon.jsx` | P |
| B8 | "Upcoming orders" lista pedidos passados e concluídos (só ordena, não filtra) | `ProDashboard.jsx:93` | P |
| B9 | Travessões ainda em texto visível, apesar da tarefa T9: título da aba em `index.html:20`, `Catalog.jsx:58`, `format.js:46`, `OrderDetail.jsx:139`, `Contact.jsx:171` | vários | P |
| B10 | Confirmação do wizard mostra a data crua (`2027-01-15`), o rótulo "Pick a date" como se fosse o prazo, e omite os serviços escolhidos | `RequestWizard.jsx` | P |
| B11 | Upload de fotos guarda só o nome do arquivo, mas a tela diz "Pros will see exactly this" | `RequestWizard.jsx:288` | P |
| B12 | Legenda de "Recent work" tem a primeira letra cortada pelo canto arredondado | `ProProfile.jsx:146` | P |
| B13 | `PagePlaceholder.jsx` é código morto (nenhum import) | `components/shared` | P |

### SEO

Resultado da varredura das 23 rotas:

| Grupo de rota | Título | Canonical | Observação |
|---|---|---|---|
| `/`, `/categories`, `/categories/cleaning`, `/pros`, `/about`, `/contact` | próprio | sim | OK |
| `/request`, `/login`, `/client`, `/pro` | próprio | sim | `noindex`, correto |
| `/become-a-pro`, `/catalog/cleaning` | **genérico** | **não** | Duas páginas de aquisição sem SEO próprio |
| `/pros/:slug` (8 no sitemap) | **genérico** | **não** | Além de serem perfis fictícios |
| `/categories/:slug` (15 no sitemap) | **genérico** | **não** | Páginas ralas, todas com o mesmo título |
| `/pro/leads`, `/pro/orders`, `/pro/premium` e afins | **genérico** | **não** | Sem `noindex` próprio |

Outros pontos:

- **S1. Link compartilhado não gera prévia.** O HTML servido só tem `<title>`. Descrição e Open Graph entram por JavaScript, e os robôs de WhatsApp, Facebook, LinkedIn e Slack não executam JavaScript. Todo link do site compartilhado aparece sem imagem e sem descrição. Solução: pré-renderizar as rotas públicas no build.
- **S2. Sitemap contraditório.** Lista `/request`, que é `noindex`. Lista 15 páginas "coming soon" e 8 perfis fictícios. `lastmod` fixo em 2026-08-30.
- **S3. Tudo responde 200.** Não existe 404 real, o que gera soft 404.
- **S4. Imagem de Open Graph vem direto do Unsplash**, sem controle de disponibilidade nem de corte.

---

## 8. Performance, acessibilidade e infraestrutura

### Performance (para chegar no limite D-029)

| # | Causa | Evidência | Proposta |
|---|---|---|---|
| P1 | O elemento de LCP é a foto do hero, 1600 px, vinda do Unsplash, sem `srcset`, sem `fetchpriority`, sem `preconnect` | Lighthouse: LCP 3,9 s nessa imagem | Hospedar as fotos no próprio site em AVIF ou WebP, com `srcset`, dimensões e prioridade alta no hero |
| P2 | Google Fonts bloqueia a renderização | Lighthouse: 300 ms | Hospedar Inter e Geist Mono localmente com `preload` |
| P3 | Nenhuma imagem tem `width` e `height`, nenhuma é `lazy` | Varredura: 0 de 8 na home | Dimensões em todas, `loading="lazy"` abaixo da dobra |
| P4 | `framer-motion` entra no bundle de entrada só para a "pílula" do menu | 67 KiB de JS não usado | Trocar por CSS ou carregar sob demanda |
| P5 | Tawk carrega em todas as páginas, no carregamento | `index.html` | Carregar no primeiro clique em "Talk to a Specialist" ou após ociosidade |
| P6 | Avatares dependem de `ui-avatars.com` | 10 requisições em `/pros` | Gerar as iniciais em CSS, sem rede |

### Acessibilidade

O ponto forte: zero violação de contraste no axe, foco visível, `prefers-reduced-motion` respeitado, e o padrão de validação do wizard (botão nunca desabilitado, mensagem por campo, foco no erro) é melhor que a média.

| # | Problema | Evidência |
|---|---|---|
| A1 | Drawer mobile sem `role="dialog"`, sem mover o foco, sem `Escape`, sem travar a rolagem do fundo | F11 |
| A2 | Não existe link "pular para o conteúdo" | Primeiro Tab cai no logo |
| A3 | Hierarquia de títulos quebrada: `h4` no rodapé e em cards logo depois de `h2` | axe: 36 telas |
| A4 | Alvos de toque pequenos no mobile: links do rodapé com 17 px de altura, breadcrumb com 21 px | Varredura mobile |
| A5 | Grupos de escolha única (categoria, prazo) são botões soltos, sem `role="radio"` nem `aria-pressed` | `RequestWizard.jsx` |
| A6 | Formulários sem `autocomplete` (`name`, `tel`, `street-address`, `email`) | Todos os formulários |
| A7 | `/become-a-pro` e `/contact` usam botão desabilitado sem explicar o que falta, o oposto do padrão do wizard | `BecomeAPro.jsx:311`, `Contact.jsx:125` |
| A8 | Eyebrow cinza (`neutral-500`) sobre foto escura nos heros de About e Become a pro | Visual, NV5 |
| A9 | `/login` sem `<main>`; região rolável sem foco no perfil mobile | axe |

### Infraestrutura, CI e repositório

| # | Ponto | Proposta | Tamanho Forja |
|---|---|---|---|
| I1 | Sem headers de segurança (F3) | HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors` no `nginx.conf` | G (infra) |
| I2 | Deploy não depende do CI; `main` sem proteção (C5) | Ver C5 | G (infra) |
| I3 | Sem monitoramento de erro nem de uptime. O `ErrorBoundary` só escreve no console | Sentry no front e uptime fora da VPS, como a Forja pede para site institucional | M |
| I4 | Zero testes | Vitest para `lib/` (datas, formatação, validadores) e um smoke de Playwright do wizard | M |
| I5 | Node 22 no CI e Node 24 no Docker | Alinhar numa versão | P |
| I6 | `Dockerfile` copia tudo antes do `npm ci`, sem cache de camada | Copiar `package*.json` primeiro | P |
| I7 | Repo com 34 MB, 33 deles em `Logo/` e `Mockups Sites/`; `lighthouse.json` rastreado apesar de estar no `.gitignore`; README vazio; 5 relatórios de estado soltos na raiz | Mover binários para o Drive ou LFS, criar `docs/`, escrever o README | P |
| I8 | `vercel.json` e projeto Vercel remanescentes | Remover depois da virada de DNS confirmada | P |

---

## 9. UI e UX

Avaliação feita sobre 95 screenshots (18 telas em desktop 1440 px e mobile 390 px, mais o wizard passo a passo) e testes de fluxo.

### 9.1 Problemas estratégicos (mudam o desenho, não só o pixel)

**U1. O site promete dois produtos diferentes.**
A Home e o About vendem um marketplace: "Review quotes, check credentials, and pick who does the work", "up to five pros". O wizard entrega um concierge: "Send to our team", "A specialist will contact you within 2 hours". Depois do envio, o botão principal é "Back to home", a lista de pros fica órfã do fluxo e a área do cliente mostra "Quotes received: 0" para sempre.
*Proposta:* escolher um modelo para o MVP. Minha recomendação é o concierge assumido ("nós escolhemos o pro certo para você"), porque é o único que dá para operar sem base de pros, e dizer isso com orgulho em vez de simular um marketplace. Contraponto: se o pitch ao cliente é "Thumbtack mais simples", o concierge pode parecer um passo atrás. Aí o caminho é manter a narrativa de marketplace e fechar o fluxo de verdade (ver U8).

**U2. Uma categoria ativa, quinze "em breve", e a interface dá 15/16 do espaço para o que não existe.**
No mega menu, 15 de 16 itens dizem "Coming soon". No hero, 4 dos 5 atalhos levam a um beco sem saída. No passo 2 do wizard, 15 dos 16 blocos estão desabilitados. O título "One place for every home service." promete o que o produto não tem.
*Proposta:* posicionar como o melhor lugar para limpeza, com as outras categorias em uma linha discreta e uma lista de espera real. O que está ativo ganha o espaço nobre.

**U3. O wizard tem um passo inteiro com uma única resposta possível.**
São 6 passos. O passo 2 ("What do you need done?") só aceita "Cleaning". Quem chega de `/categories/cleaning` já vem com isso escolhido e mesmo assim confirma.
*Proposta:* pular o passo enquanto houver uma categoria só. Fica em 5 passos. Junto: salvar rascunho em `sessionStorage`, colocar o passo na URL para o Voltar do navegador funcionar, exigir pelo menos um serviço ou uma descrição no passo de detalhes, e terminar em "Acompanhar meu pedido" em vez de "Back to home".
*Contraponto sobre pedir contato primeiro:* pedir nome e telefone antes de mostrar valor é atrito. Só compensa se o contato for salvo no servidor para recuperar abandono. Hoje não é, então é atrito sem retorno. Com o backend da Onda 4 ligado, eu manteria a ordem atual.

### 9.2 Problemas visuais com evidência

**U4. O botão primário some em fundo escuro.**
O primário é quase preto. Em faixa preta ele vira texto solto, sem forma de botão: "Become a pro" no fim da Home, "Post a cleaning job" no fim de `/categories/cleaning`, "Describe my job" no Catalog. No hero mobile, "Find pros" preto sobre foto escura quase desaparece. São os CTAs mais importantes das páginas.
*Proposta:* regra única no design system: sobre preto ou sobre foto, o CTA é a variante `accent` (verde com rótulo escuro, 11,46:1). De quebra, o verde da marca ganha função. Hoje ele quase não aparece em ação nenhuma.

**U5. Fotografia.**
A foto do hero mostra uma pessoa de máscara respiratória e óculos de proteção, o que comunica risco, não uma casa limpa e agradável. A mesma foto da mão com luva aparece em três lugares (hero de Cleaning, hero de Become a pro, capa de todos os perfis) e a do quarto em outros três.
*Proposta:* um conjunto pequeno e coerente de 8 a 10 fotos licenciadas, hospedadas no próprio site. Resolve marca e LCP ao mesmo tempo. A pergunta Q2 de `spec/open-questions.md` já previa isso.

**U6. Resto da marca antiga.**
Os avatares usam os tons de teal do sistema v1 (`08A696` e `057267`), não o verde v2.

**U7. A área do pro não parece uma área logada.**
Em `/pro`, a tela diz "Welcome back, Sofia" embaixo de uma navbar que oferece "Sign in" e "Post a job". O mesmo em `/client`.
*Proposta:* um casco próprio para `/pro` e `/client`: avatar, troca de perfil, etiqueta "Demo", sem os CTAs de visitante.

**U8. O ciclo da demonstração não fecha.**
O pedido feito como cliente não aparece como lead em `/pro/leads` (testado: não aparece). Fechar esse ciclo no `localStorage` é barato e transforma a apresentação: enviar o pedido, trocar para o perfil do pro, ver o lead chegar, converter em ordem de serviço.

**U9. Mobile.**
- A navbar mobile não tem CTA, só o menu.
- Em `/pros`, navbar e barra de filtros fixas somam 238 px, 28% da tela. Proposta: recolher os filtros em um botão "Filtros".
- O seletor de idioma some no mobile, justamente onde o público hispânico de Miami mais usaria.
- A barra inferior do wizard tem o botão "Continue" deslocado para a esquerda por causa do espaço reservado ao chat no lado errado (H1).

**U10. Ritmo e acabamento.**
- Vãos grandes sem conteúdo entre seções, mais visíveis na Home (depois das categorias) e em `/categories/cleaning` (em volta da faixa de fotos).
- Os cards "Residential" e "Commercial" têm foto com canto arredondado e texto sem borda, com aparência de inacabado.
- A grade de 14 serviços termina com uma linha de 2 cards e um buraco.
- No perfil do pro, a coluna da direita fica vazia depois do primeiro card.

**U11. Inconsistências de interação.**
- Na Home os cards de serviço não são clicáveis; em `/categories/cleaning` os mesmos cards são.
- O preço aparece na Home, no Catalog e no perfil, mas foi removido de `/categories/cleaning` (T6). Falta uma política única.
- Os cards de pros na Home não levam ao perfil.
- Na faixa final da Home, os dois botões levam para o mesmo lugar.
- No Catalog e na página de Cleaning, clicar num serviço específico abre o wizard sem aquele serviço marcado. Proposta: `?service=` na URL.

**U12. Microcopy.**
- `/login` diz "Welcome back" e "Choose your account type" numa tela que não autentica ninguém.
- "Sign out" apenas volta para a Home.
- "Takes about 90 seconds" para 6 passos não foi medido.
- O Contact admite em público que é "this preview".

### 9.3 O que está bom e deve ser preservado

- Tokens de design com contraste medido e documentado no próprio código.
- Padrão de validação do wizard.
- O tom honesto do About e da faixa de preços de Become a pro, que é o melhor ativo de copy do site.
- Error boundaries em duas camadas e tratamento de chunk desatualizado.
- Code splitting por rota.
- Comentários que explicam o porquê das decisões.

---

## 10. Plano proposto

Nada disto foi iniciado. Cada onda vira um PR próprio, com tamanho declarado e os gates da Forja. Os prazos são estimativa minha, pendentes de comprovar.

| Onda | Objetivo | Itens | Tamanho | Portão | Estimativa |
|---|---|---|---|---|---|
| **0. Contenção** | Parar o risco sem redesenhar nada | `noindex` global; selo "Prototype · sample data"; confirmações honestas nos 3 formulários; esconder WhatsApp, e-mail e redes quebrados; sitemap reduzido | P | Amarelo: faço e aviso | meio dia |
| **1. Correções** | Zerar bugs confirmados e o portão de dependências | B1 a B13; `npm audit fix`; testes de regressão para datas e validadores | M | Amarelo | 1 a 2 dias |
| **2. SEO e performance** | Passar no D-029 e ter prévia de link | `<Seo>` em todas as rotas; 404 real; sitemap gerado no build; pré-render das rotas públicas; fotos e fontes locais; Tawk sob demanda | M | Laranja: aprovo antes (muda o build) | 2 a 3 dias |
| **3. UI e UX** | Aplicar a seção 9 | Foco em limpeza (U2); wizard em 5 passos com rascunho (U3); CTA `accent` em fundo escuro (U4); casco logado (U7); ciclo da demo fechado (U8); mobile (U9); acessibilidade A1 a A9 | M, com aprovação visual | Laranja: prévia com screenshots por rota antes do merge | 4 a 6 dias |
| **4. Produto real** | Sair de protótipo | Leads por webhook (n8n para Kommo); Privacy e Terms; headers de segurança; proteção do `main` e deploy dependente do CI; Sentry e uptime | **G** | Vermelho: só com o Rael (integração nova, infra, dado pessoal) | a definir em spec |

Ordem recomendada: 0 hoje, 1 em seguida, e só então 2 e 3 em paralelo. A Onda 4 precisa de spec própria e das decisões abaixo.

Rollback de qualquer onda: revert do PR. O deploy fixa a imagem por `sha`, então voltar é reapontar para o `sha` anterior no Coolify.

---

## 11. Decisões que travam o trabalho (para o Rael)

1. **O site em `neatlyfy.grupototum.com` é uma demonstração ou um produto público?**
   Recomendo tratar como demonstração: `noindex` e selo de protótipo agora. É reversível e remove o risco dos itens C1 e C2 de imediato.
2. **Miami ou Bay Area?**
   O repo diz Miami. O commit local do Kleber diz Bay Area. Preciso de uma resposta antes de mexer em qualquer texto de mercado.
3. **Marketplace ou concierge no MVP?**
   Define o desenho do wizard, da área do cliente e do papel da lista de pros (U1).
4. **Posso executar a Onda 0 e a Onda 1?**
5. **Qual é o ID da task no Totum System** para vincular os PRs?
6. **Posso instalar `gitleaks` e Semgrep no CI** para fechar o NV4?

---

## 12. Evidências e como reproduzir

- Baseline: `cd Site && npm ci && npm run lint && npm run build && npm audit`.
- Bug de fuso: `TZ=America/New_York node -e 'console.log(new Intl.DateTimeFormat("en-US",{dateStyle:"medium"}).format(new Date("2026-12-01")))'` imprime `Nov 30, 2026`.
- Produção: `curl -sI https://neatlyfy.grupototum.com/` e comparar o hash dos assets com `Site/dist/index.html`.
- Proteção de branch: `gh api repos/totum-sites/neatlyfy/branches/main --jq .protected`.
- Screenshots, varredura de rotas e relatórios do Lighthouse ficaram na pasta temporária da sessão e não foram commitados para não inflar o repo. Posso anexar os que forem úteis ou regerar tudo a qualquer momento.

**Fim do diagnóstico. Aguardando o "pode ir" e as respostas da seção 11.**
