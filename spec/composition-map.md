# Neatlyfy · Mapa de Composição

**Passo 3 do Blueprint (Estrutura)** · v1.0 · 2026-08-01
**Fonte:** `system-spec.yaml` + `design-tokens.json`. Este MD é **gerado da spec**, não editado à mão.

Cada tela abaixo registra só o **delta** em relação ao sistema comum. O que não aparece aqui herda o sistema.

Confiança: `measured` = medido de arquivo · `observed` = lido dos mockups aprovados · `decided` = decisão de projeto · `inferred` = dedução minha, precisa confirmação.

---

## Inventário e prioridade

| # | Tela | Rota | Lado | Papel no funil | Estado |
|---|---|---|---|---|---|
| 1 | Home | `/` | demanda | hook | mockup aprovado |
| 2 | Categories | `/categories` | demanda | orientação + SEO | mockup aprovado |
| 3 | Request wizard | `/request` | demanda | **conversão** | mockup aprovado |
| 4 | Pros list | `/pros` | demanda | comparação | mockup aprovado |
| 5 | Pro profile | `/pros/:id` | demanda | decisão | mockup aprovado |
| 6 | Become a pro | `/become-a-pro` | oferta | aquisição de pro | mockup aprovado |
| 7 | Footer | global | ambos | navegação + SEO | **não desenhado** |
| 8 | Auth | `/signin` `/signup` | ambos | acesso | **não desenhado** |
| 9 | Pro inbox, créditos, budget | `/pro/*` | oferta | **receita** | **fora do escopo atual** |

O item 9 é a observação mais importante deste documento: **o motor de receita não tem tela nenhuma.** As 6 aprovadas são o funil de demanda mais uma página de captação de pro. Nenhuma delas cobra de ninguém. Isso é correto para o demo clicável e é metade do produto para o MVP de negócio.

---

## 1 · Home

```
Page[/]
├── Navbar                                  (sistema, variante padrão)
├── Hero                                    full-bleed, altura 82vh mín 640px
│   ├── Media: photo                        cobertura total, object-position center
│   ├── Scrim                               gradiente vertical, 0% no topo → 70% ink em 55%
│   └── Stack (centro, largura máx 720px, ancorado em 55% da altura)
│       ├── h1        "Find a pro, not a headache."       typography.display, neutral-0
│       ├── p         "Tell us the job. Get real quotes…" bodyLarge, neutral-0 a 88%
│       ├── SearchBar variante on_photo                   space.8 acima
│       └── ChipRow   7 chips, variante on_photo          space.5 acima, scroll-x no mobile
├── TrustStrip                              bg paper, py section.sm, border-y hairline
│   └── 3 × [icone teal-400 20px + label body text.secondary], divisor 1px hairline
├── HowItWorks                              [ausente no mockup, herdado do PRD]
├── FeaturedPros                            [ausente no mockup]
├── CategoriesPreview                       [ausente no mockup]
├── ProCta                                  faixa ink, convite ao lado da oferta
└── Footer                                  NÃO DESENHADO
```

**Delta e correções**

| Item | Achado | Ação |
|---|---|---|
| Scrim | `observed`: o headline cai sobre o rosto do pintor. O scrim do mockup é fraco e o contraste depende do pixel da foto. | `decided`: gradiente medido, 70% de ink na faixa do texto. Contraste passa a ser garantido por token, não por sorte na foto. |
| Copy | "It is free." | `decided`: "It's free." Inglês nativo usa contração. "It is" soa a manual traduzido. |
| Chips | 5 no mockup, 7 categorias no sistema | `decided`: mostrar 5 + chip "More" que abre `/categories`. |
| Trust strip | "4.8 average rating" com zero usuários | `decided`: bloqueado por CI-01. Renderiza só com dado real. Fallback: "Every pro background checked" sozinho, que é verdade estrutural e não métrica. |
| Ordem | O mockup mostra só o primeiro viewport | `inferred`: as 4 seções seguintes vêm do PRD v1.0 e ainda não foram desenhadas. Precisam de mockup ou de decisão de cortar. |

**Job da tela:** transformar visitante em request. A única métrica que importa é a taxa de clique no SearchBar ou num chip.

---

## 2 · Categories

```
Page[/categories]
├── Navbar                                  link "Categories" em estado active
├── PageHeader                              py section.md
│   ├── Breadcrumb   "Home / Categories"    small text.muted
│   ├── h2           "Every job around the house."
│   ├── p            "Seven categories. Every pro is background checked…"
│   └── Input md     "Search a service"     alinhado à direita, largura 4 col
├── CategoryGrid                            12 col
│   ├── CategoryTile/featured  "Cleaning"   span 5 col × 2 row, foto
│   └── 6 × CategoryTile/standard           grid 3 × 2 nas 7 col restantes
│       └── badge "Popular" em 2 delas
└── DescribeCta                             faixa ink full-bleed
    ├── p       "Not sure which one you need?…"   h3 neutral-0
    └── Button/outline_inverse "Describe my job"  → /request
```

**Delta e correções**

| Item | Achado | Ação |
|---|---|---|
| Grid | `observed`: os 6 tiles pequenos são caixas idênticas 3×2. Eu havia pedido assimetria. | `decided`: **manter como está.** A assimetria aqui prejudicaria a varredura. Sete categorias comparáveis pedem grid comparável. O tile grande já quebra a monotonia. Registro como desvio consciente da diretriz, não como erro. |
| Popular | Caiu em Handyman e Electrical | `decided`: a badge passa a ser **derivada de dado** (volume de request nos últimos 30 dias), não hardcoded. Sem dado, não renderiza. |
| Contagens | "184 pros" etc. inventadas | `decided`: CI-01. Sem pro real, esconde a contagem inteira. Categoria sem número é honesta, categoria com número falso é infração. |
| SEO | Ausente | `inferred`: esta tela é a raiz do motor orgânico. Precisa de `/categories/:slug` e `/[categoria]/[cidade]`. Não está no escopo das 6 e é o que traz tráfego de graça. Ver Questões em Aberto. |

---

## 3 · Request wizard

```
Page[/request]                              sem navbar, sem footer
├── Panel/ink                               38% largura, altura total
│   ├── Logo/inverse                        topo, space.10
│   └── StepRail                            centro vertical
│       ├── item done     "Service"   valor "Interior painting"
│       ├── item done     "Location"  valor "Coral Gables, FL"
│       ├── item current  "Timing"
│       └── item pending  "Details"
│   └── p "Takes about 90 seconds"          rodapé, caption neutral-500
└── Panel/paper                             62% largura, conteúdo máx 640px
    ├── Row                                 ProgressBar + "Step 3 of 4" small text.muted
    ├── h2      "When do you need it?"
    ├── p       "This helps pros tell you who is actually available."
    ├── RadioGroup                          4 × OptionRow, gap space.3
    │   └── selected: "This week"
    └── ActionRow                           Button/link "Back" ⟷ Button/primary "Continue"
```

**Delta e correções**

| Item | Achado | Ação |
|---|---|---|
| Qualidade | `observed`: é a melhor das 6. Hierarquia limpa, um caminho só, zero ruído. | Vira **referência de linguagem** para toda tela transacional. |
| Ícones | "This week" e "This month" usam o mesmo calendário | `decided`: 4 ícones distintos. Ícone repetido anula a função dele, que é diferenciar sem leitura. |
| "Back" | Teal sublinhado sobre claro | `decided`: `teal-700` por CR-03. O teal do mockup reprovaria. |
| Passos 1, 2, 4 | Não desenhados | `inferred`: herdam este layout exato. Delta: passo 1 = textarea + chips; passo 2 = input de local + geolocalização; passo 4 = textarea opcional + upload de foto. |
| Persistência | Ausente | `decided`: o estado do wizard precisa sobreviver a refresh e a fechar aba. Abandono no meio do funil é a maior perda de um marketplace. |

**Job da tela:** é aqui que o dinheiro nasce. Todo request completo vira lead vendável. Cada passo a mais derruba conversão, então 4 passos é o teto, não a meta.

---

## 4 · Pros list

```
Page[/pros]
├── Navbar
├── FilterBar                               sticky abaixo da navbar, border-y hairline
│   ├── 5 × FilterPill                      esquerda
│   └── Select "Sort: Best match"           direita
├── Layout 2 col                            8 col + 4 col
│   ├── Results                             8 col
│   │   ├── h3    "Interior painting near Coral Gables, FL"
│   │   ├── p     "9 pros can quote this job"   small text.muted
│   │   └── 3 × ProRow                      separadas por hairline
│   │       └── row[0] flag "Top pro"
│   │   └── LoadMore                        [ausente no mockup]
│   └── StickyPanel                         4 col
│       ├── h4    "Your request"
│       ├── 4 × DefinitionRow               label text.muted / valor text.primary
│       ├── Divider hairline
│       ├── Button/primary "Get quotes from all 9"
│       └── p "Pros pay to quote. You never do."  caption text.muted, fora do card
└── Footer                                  NÃO DESENHADO
```

**Delta e correções**

| Item | Achado | Ação |
|---|---|---|
| "Top pro" | `observed`: flutua acima da coluna de preço, sem âncora visual | `decided`: canto superior direito da linha, alinhado ao topo do avatar. |
| Avatares | Recortes retangulares, proporções diferentes entre si | `decided`: `avatarMd` 72px, `radius.lg`, `object-fit: cover`, ponto focal no rosto. |
| Paginação | Ausente | `decided`: "Showing 3 of 9" + Button/ghost "Show more". Nunca scroll infinito: quebra o botão voltar e destrói o SEO da página. |
| TrustBadge | O selo ao lado do nome é um check diferente do check do logo | `decided`: um ícone só no sistema. Ver componente `TrustBadge`. |
| Diversidade | Luis Hernandez, Darnell Carter, Maria Gonzalez | `observed`: acertou o perfil demográfico de Miami sem eu pedir. Manter como padrão dos seeds. |
| "Get quotes from all 9" | Dispara 9 leads pagos de uma vez | `decided`: **este botão é a alavanca de receita da plataforma.** Precisa de confirmação e de regra de teto, senão o pro recebe enxurrada de lead frio e a reputação queima em 60 dias. Ver Questões em Aberto. |

---

## 5 · Pro profile

```
Page[/pros/:id]
├── Navbar
├── CoverStrip                              full-bleed, altura 22vh, foto de trabalho concluído
├── IdentityBar                             sobrepõe a base da cover
│   ├── Avatar lg 120px                     ring 4px neutral-0
│   └── Card flutuante                      bg neutral-0, radius.lg
│       ├── h2 "Marcus Ellery" + TrustBadge
│       ├── p  "Ellery Painting Co. · Coral Gables, FL"   text.muted
│       └── FactRow  Rating · reviews · jobs · "Pro since 2021"   divisores hairline
├── Layout 2 col                            7 col + 4 col (1 col de respiro)
│   ├── Content                             7 col
│   │   ├── Section "About"          2 parágrafos body
│   │   ├── Section "What I do"      lista 2 col, serviço ⟷ preço, hairline entre linhas
│   │   ├── Section "Recent work"    3 fotos
│   │   └── Section "Reviews"        2 × ReviewItem + link "See all"
│   └── StickyPanel                         4 col
│       ├── caption "Free to ask"
│       ├── h4 "Tell Marcus about your job"
│       ├── Button/primary "Request a quote"
│       ├── Button/outline "Message"
│       ├── Divider
│       └── 3 × TrustRow  icone + label
└── Footer                                  NÃO DESENHADO
```

**Delta e correções**

| Item | Achado | Ação |
|---|---|---|
| Card de identidade | `observed`: o nome vem num card branco sobrepondo a foto. Eu não especifiquei isso e ficou melhor que o previsto. | `decided`: promovido a componente do sistema. Resolve contraste sobre foto sem precisar de scrim. |
| Datas de review | "May 8, 2024" e "Apr 22, 2024" | `decided`: **defeito.** Hoje é agosto de 2026. Um "Top pro" com 127 reviews cuja última é de dois anos atrás contradiz a própria credencial. Seeds passam a usar data relativa ao build. |
| "Recent work" | 3 fotos iguais em vez do arranjo escalonado | `decided`: manter iguais. Portfólio comparável pede grid comparável, mesma lógica das categorias. |
| Balanço | Coluna esquerda muito mais densa que a direita | `decided`: aceitável. O painel direito é âncora de conversão, não conteúdo. |
| Reviews | Sem filtro por nota, sem resposta do pro | `inferred`: filtro pode esperar. Resposta do pro não: é o que transforma review ruim em prova de serviço. |

---

## 6 · Become a pro

```
Page[/become-a-pro]
├── Navbar/transparent                      logo inverse + Button/outline_inverse "Sign in"
├── Hero                                    full-bleed, altura 68vh
│   ├── Media: photo                        eletricista + van, grade quase monocromático
│   ├── Scrim                               gradiente horizontal, 85% ink à esquerda → 0% à direita
│   └── Stack                               ancorada bottom-left, largura máx 560px
│       ├── eyebrow  "FOR PROS"             typography.eyebrow, teal-400
│       ├── h1       "Stop chasing work. / Let it come to you."   display, 2 linhas forçadas
│       ├── p        "Set your trades, set your weekly budget…"   bodyLarge, neutral-0 a 85%
│       └── ActionRow  Button/primary lg "Create your profile" + Button/link inverse "See how pricing works"
├── StatBand                                bg paper, py section.md
│   └── 3 × StatItem                        divisores 1px hairline
│       ├── "$0"  / "to join"         / "No subscription, no monthly fee."
│       ├── "9"   / "leads a week"    / "Median for active pros in Miami."
│       └── "48h" / "to get verified" / "Background check and license review."
│   └── Motif: checkmark teal-400           canto inferior direito, cortado pelo frame
└── [restante da página não desenhado]
```

**Delta e correções**

| Item | Achado | Ação |
|---|---|---|
| Motivo do check | `observed`: o check teal no canto inferior direito ficou **grande demais e colide com o bloco "48h"**. Lê como acidente, não como assinatura. | `decided`: reduzir para ~40% do tamanho atual, deslocar para fora da coluna de texto, opacidade 100% mantida. Segundo-olhar precisa ser notado depois, não competir na primeira leitura. |
| Copy do modelo | "only pay for the leads you choose to answer" | `observed`: **correto e honesto para pay-per-lead.** É o conserto do erro do doc v1.0 aterrissando. Manter literalmente. |
| "$0 to join" | Verdadeiro mas incompleto | `decided`: CI-02. Precisa de uma linha adjacente: crédito é pré-pago e não volta se o cliente escolher outro pro. Esconder isso é criar o mesmo churn que queima o Thumbtack. |
| "9 leads a week" | Inventado | `decided`: CI-01. Sem base real, o bloco inteiro sai. |
| Grade da foto | Quase monocromático, teal como único acento | `observed`: funcionou. Vira a regra de tratamento fotográfico do lado da oferta, para separar visualmente do lado da demanda. |
| Resto da página | Benefícios, como funciona, depoimentos, form, FAQ | `inferred`: existem no PRD v1.0, não foram desenhados. Depoimentos precisam ser reais ou não existir. |

---

## Verificação de consistência entre as 6

Medi as 6 imagens em vez de julgar a olho.

```
Azul detectado em qualquer tela ............ 0 pixels    ✅ trava de paleta segurou
Teal dominante por tela .................... #038380 a #049D90
   variação máxima ......................... ΔL* ≈ 6     aceitável, em código é um token só
Roxo, mesh, glow ........................... ausente     ✅
Navbar consistente ......................... telas 1,2,4,5   ✅
Radius consistente ......................... ✅
Grade fotográfica consistente .............. ✅ (com quebra intencional na tela 6)
Escala tipográfica ......................... ✅ mesma família geométrica
```

**Nenhuma tela introduziu token fora do sistema.** É o teste que o escopo `flow` exige antes de especificar, e ele passou.

---

## O que este mapa deixa em aberto

Está tudo consolidado em `open-questions.md`. Os três que travam o Passo 5:

1. O SVG do logo continua sendo autotrace inutilizável.
2. Fonte das fotografias no MVP real (não existe pro cadastrado).
3. Regra de teto do "Get quotes from all 9", que é a alavanca de receita e o risco de queimar a base de pros.
