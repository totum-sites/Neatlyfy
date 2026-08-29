# Neatlyfy · Auditoria de UI/UX

**Passo 4 do Blueprint** · Modo COMPLETA, 8 pilares · v1.0 · 2026-08-01
**Entrada:** 10 telas (6 desktop rodada 1, Home 2ª dobra, Become a pro 2ª dobra, Footer, Mobile 3 telas) + `system-spec.yaml` + `design-tokens.json` + `composition-map.md`
**Classificação:** `ESTRUTURAL` exige voltar ao Passo 3 e corrigir a spec · `COSMÉTICO` corrige na implementação

---

# PILAR 1 · Gestalt

**O que está funcionando bem**

Proximidade está correta em quase tudo. No card de pro da lista, os três blocos (identidade, credencial, ação) têm espaçamento interno menor que o espaçamento entre eles, então o olho agrupa certo sem precisar de caixa. O uso de hairline em vez de card no `ProRow` é a decisão de Gestalt mais acertada do conjunto: separa por continuidade, não por fechamento, e isso deixa a lista escaneável sem virar parede de caixas.

Figura e fundo funciona no wizard. O painel carvão à esquerda empurra o conteúdo do lado claro para primeiro plano sem precisar de sombra.

**Problemas encontrados**

`COSMÉTICO` · Na Home 2ª dobra, os numerais `01 02 03` em outline claro ficam **atrás e acima** dos ícones, e o `02` é teal enquanto `01` e `03` são cinza. A intenção era marcar o passo central, mas o resultado quebra semelhança: três itens de mesma função com tratamento diferente sugere que o `02` é outra coisa, não que é mais importante. Como não há hierarquia real entre os três passos, a diferenciação é ruído.

`COSMÉTICO` · Na barra de filtros da lista mobile, a última pill está cortada no meio da palavra (`Rat...`). Cortar no meio de uma palavra lê como bug de layout, não como afordância de rolagem. O corte precisa cair no meio da **pill**, não da palavra.

`ESTRUTURAL` · Os chips de categoria na Home mobile são **tiles quadrados com ícone e rótulo**, enquanto na Home desktop são **pills de texto**. Mesmo elemento, mesma função, duas linguagens visuais. Ou o componente tem duas variantes declaradas na spec, ou uma das duas está errada.

**Sugestão prática**

No timeline de três passos, tire o teal do `02` e deixe os três numerais em `neutral-300`. Se quiser um acento, coloque no ícone do `03` ("Hire with confidence"), que é o passo de conversão, não no meio do fluxo.

Na barra de filtros, defina `scroll-padding-inline-end: 24px` e garanta que o container corte a pill inteira, com fade de 24px sobre a borda.

Declare `Chip` com duas variantes na spec: `Chip/text` (desktop, altura 36px) e `Chip/tile` (mobile, 72×72px com ícone acima do rótulo). A variante tile é melhor para toque, então ela é a decisão certa, só precisa existir formalmente.

---

# PILAR 2 · Hierarquia de Informação

**O que está funcionando bem**

O wizard tem hierarquia exemplar: um título, uma linha de apoio, quatro opções, uma ação. Não há nada disputando atenção. É a tela mais bem resolvida das dez e deve virar a régua das telas transacionais.

O Footer acertou o mais difícil: a faixa de CTA no topo está separada das colunas de link por um divisor, então ela lê como conteúdo, não como rodapé. Isso recupera uma conversão que a maioria dos sites joga fora.

**Problemas encontrados**

`COSMÉTICO` · Na Home desktop (1ª dobra), o headline cai sobre o rosto do pintor. O scrim é fraco e o contraste passa a depender de qual pixel da foto está atrás de cada letra. Já registrado como `CR-06` na spec e resolvido por token, mas o mockup mostra o sintoma.

`ESTRUTURAL` · Na Become a pro 2ª dobra, o bloco grande da esquerda ("You pick the jobs") tem o **título maior** que o `h3` da faixa de precificação ("You buy credits"). A faixa de precificação é o argumento mais importante da página inteira, porque é onde a objeção do pro mora. Ela está tipograficamente subordinada a um benefício genérico.

`COSMÉTICO` · Na lista mobile, o botão `View profile` ocupa largura total abaixo de cada pro. Isso dá a ele o mesmo peso visual do CTA principal fixo no rodapé (`Get quotes from up to 5`). Dois pesos iguais competindo, quando um é navegação e outro é conversão.

**Sugestão prática**

Suba o `h3` da faixa "How paying works" para `typography.h2` e desça o do bloco de benefício para `h3`. O argumento de dinheiro precisa ser o pico tipográfico da página.

Na lista mobile, transforme `View profile` em link de texto alinhado à direita dentro da linha do pro, ou em botão `outline` de largura automática. Reserve largura total só para o CTA fixo.

---

# PILAR 3 · Proporções e Grid

**O que está funcionando bem**

Alinhamento é rigoroso em todas as dez. Nenhum elemento está fora do grid, nenhuma margem está impar. As três colunas da Home 2ª dobra e as quatro do Footer batem no mesmo gutter.

A assimetria da Become a pro (bloco grande + dois empilhados) executou exatamente o que a spec pedia e é o melhor uso de proporção do conjunto.

**Problemas encontrados**

`COSMÉTICO` · No Footer, a coluna "Services" tem 7 itens e "Company" tem 4. O desalinhamento inferior é visível e não tem propósito. Não é erro de grid, é erro de distribuição de conteúdo.

`COSMÉTICO` · A faixa "How paying works" na Become a pro sangra até a borda da viewport, mas seu conteúdo interno está alinhado ao container, e o botão "See credit prices" ficou colado demais na borda direita comparado ao respiro do texto à esquerda.

**Sugestão prática**

No Footer, mova "Sign in" da coluna "For pros" para a linha inferior junto com os links legais, e distribua as cidades de forma que nenhuma coluna passe de 6 itens. Sete é o teto de Miller e "Services" está nele.

---

# PILAR 4 · Usabilidade e Clareza

**O que está funcionando bem**

A copy da faixa de precificação é o melhor texto do projeto inteiro: *"A credit costs less than a coffee. If the customer picks someone else, that credit is gone. That is the honest version, and we would rather you know it now."* Ela diz a verdade desconfortável antes que o pro descubra sozinho, e é exatamente o oposto do que o concorrente faz. Isso é vantagem competitiva escrita em UI.

`Get quotes from up to 5` aterrissou nas duas telas onde precisava. O teto virou copy, não só regra de backend.

**Problemas encontrados**

### 🔴 O achado mais grave: os dados de exemplo não fecham entre telas

`ESTRUTURAL` · O mesmo profissional tem profissão, bairro e preço diferentes dependendo da tela:

| Nome | Home 2ª dobra | Lista mobile | Become a pro | Lista desktop |
|---|---|---|---|---|
| Luis Hernandez | Interior Painting · Coral Gables · $85/hr · 4.9 (128) | Interior Painting · Coral Gables · From $340 · 4.9 (128) | — | painting · From $340 · 4.9 (128) |
| Darnell Carter | **Plumbing** · Coconut Grove · $110/hr | **Interior Painting** · Coconut Grove · From $360 | **Electrician** · Miami | **Residential painting** · From $375 |
| Maria Gonzalez | **Electrical** · Little Havana · $95/hr · 4.9 (74) | — | **Cleaner** · Coral Gables | **Interior painting** · From $325 · 4.7 (74) |

Darnell Carter é pintor, encanador e eletricista dependendo de onde você olha. Maria Gonzalez é eletricista, faxineira e pintora. Os preços do mesmo pro variam entre `$340`, `$360` e `$375`. A nota da Maria é `4.9` numa tela e `4.7` em outra.

Num demo clicável isso é fatal: a pessoa navega e vê. Em código, significa que os seeds precisam vir de **um arquivo só**. Está resolvido em `seed-data.json`.

### Outros achados

`ESTRUTURAL` · A copy diverge entre desktop e mobile na mesma tela:

```
Hero, linha de apoio
  desktop  "Tell us the job. Get real quotes from vetted pros near you. It is free."
  mobile   "Real pros. Local prices. No pressure."

Placeholder da busca
  desktop  "What do you need help with?"
  mobile   "What do you need done?"
```

As versões mobile são melhores: mais curtas, mais ritmadas, sem o "It is" que soa a manual traduzido. Recomendo adotá-las nas duas. Mas a decisão precisa ser uma só, num arquivo de strings, senão em três meses ninguém sabe qual é a oficial.

`ESTRUTURAL` · **"A credit costs less than a coffee"** é uma afirmação de preço e precisa ser verdadeira. No modelo do concorrente, um crédito custa cerca de US$1,45, mas **responder a um job consome vários créditos**: uma limpeza custa de 5 a 15 dólares em lead, um encanamento de 15 a 40. Então o crédito custa menos que um café, e o lead custa o café da semana. Do jeito que está escrito, o pro entende "responder a um job custa menos que um café", descobre a diferença no primeiro extrato, e a frase honesta vira a primeira mentira que ele viu. Reescrever para falar do custo do **lead**, não do crédito.

`ESTRUTURAL` · Nenhuma das 10 telas mostra estado vazio, carregando, erro ou foco. Marketplace novo passa a maior parte da vida em estado vazio: no dia 1 nenhuma busca retorna 9 pros. A tela de lista precisa de uma versão "3 pros" e uma versão "nenhum pro ainda" antes de ir ao ar.

`COSMÉTICO` · O `Get quotes from up to 5` dispara até 5 contatos pagos de uma vez e não tem confirmação. Do lado do cliente, ele vai receber até 5 ligações. Do lado do pro, é dinheiro queimado. Precisa de um passo de confirmação que mostre quem vai ser contatado.

**Sugestão prática**

Crie `src/content/strings.en.json` como fonte única de toda copy visível, e `src/data/seed.json` como fonte única dos pros. Nenhum texto e nenhum dado hardcoded em componente. Isso também é o que torna a versão ES possível depois sem reescrever tela.

Reescreva a linha de crédito assim:

> "Most jobs cost between $8 and $30 to answer, depending on the trade. If the customer picks someone else, that money is gone. That is the honest version, and we would rather you know it now."

Mantém a honestidade, ganha precisão, e para de prometer café.

---

# PILAR 5 · Heurísticas de Nielsen

| # | Heurística | Status | Nota |
|---|---|---|---|
| 1 | Visibilidade do status | ⚠️ atenção | Wizard tem barra + "Step 3 of 4", exemplar. Lista de pros não tem nenhum estado de carregamento. |
| 2 | Compatibilidade com o mundo real | ✅ OK | "Post a job", "Find pros", "Become a pro" são vocabulário do usuário, não do sistema. |
| 3 | Controle e liberdade | ⚠️ atenção | Wizard tem "Back". Não tem saída sem perder o progresso, nem rascunho salvo. Abandono no meio do funil é a maior perda do produto. |
| 4 | Consistência e padrões | 🔴 violação | Chips desktop vs mobile são componentes diferentes. Copy diverge entre plataformas. Dados de exemplo se contradizem. |
| 5 | Prevenção de erros | 🔴 violação | "Get quotes from up to 5" gasta dinheiro de terceiros e compromete o cliente a receber 5 contatos, sem confirmação nem revisão. |
| 6 | Reconhecimento vs memorização | ✅ OK | O rail do wizard mostra o que já foi escolhido. O painel "Your request" repete os critérios na lista. Ambos evitam memorização. |
| 7 | Flexibilidade e eficiência | ⚠️ atenção | Não há atalho para quem já sabe o que quer. Busca direta pula o wizard, mas nada indica isso. |
| 8 | Estética e minimalismo | ✅ OK | Nenhuma tela tem elemento sobrando. O sistema quase sem sombra ajuda. |
| 9 | Diagnóstico de erro | 🔴 violação | Não existe nenhuma mensagem de erro em lugar nenhum. |
| 10 | Ajuda e documentação | ✅ OK | "See how pricing works" e "See credit prices" aparecem exatamente onde a dúvida nasce. Bem posicionados. |

---

# PILAR 6 · Leis de UX

**Hick.** A primeira dobra da Home desktop oferece 13 alvos clicáveis competindo: 4 links de nav, EN|ES, Sign in, Post a job, campo de busca, botão Find pros e 5 chips. É acima do confortável, mas é convenção de marketplace e o usuário chega com intenção. Aceitável. A versão mobile resolve melhor, com 3 alvos visíveis.

**Fitts.** Mobile acerta: `Find pros`, `Get quotes` e `Continue` são todos de largura total na zona do polegar. **Um problema:** no wizard mobile, o link `Back` está imediatamente acima do botão `Continue`, ambos na zona do polegar. A distância entre um alvo destrutivo (voltar, perde o passo) e o alvo de avanço é pequena demais. Mova `Back` para o topo da tela, ao lado do "Step 3 of 4".

**Jakob.** `Get quotes from up to 5` quebra a expectativa do mercado, porque o concorrente não limita. A quebra é deliberada e é a favor do usuário, mas sem explicação ela pode ler como limitação do produto. Adicione um microtexto: *"We cap it at five so pros actually reply."*

**Miller.** Footer, coluna "Services" com 7 itens está exatamente no teto. Qualquer categoria nova exige subdividir.

**Pico e fim.** O pico é o wizard, que é a tela mais limpa e a de maior compromisso. O fim é o Footer, que está calmo e fecha com CTA. Os dois estão nos lugares certos. Isso é raro e vale preservar.

---

# PILAR 7 · Estrutura e Arquitetura da Informação

**Categorização.** As 7 categorias são do vocabulário do morador, não do organograma. Correto.

**Navegação.** Breadcrumb existe em Categories e na lista. Não existe no perfil do pro, que é a tela mais provável de receber tráfego direto de busca orgânica. `COSMÉTICO`, adicionar.

**Profundidade.** Home → wizard (4 passos) → lista → perfil → contato. São 4 níveis até a ação. Acima dos 3 recomendados, mas justificado: cada passo do wizard qualifica o lead, e lead qualificado é o produto que você vende. Mantém.

**Mobile first estrutural.** `ESTRUTURAL` · A estrutura nasceu no desktop. Dá pra ver pelo wizard: o díptico carvão e papel é uma decisão de tela larga que precisa ser desmontada no celular. A spec já prevê isso, mas o fato de a decisão de identidade visual morar num elemento que não sobrevive ao mobile é um sinal de que a identidade está ancorada no lugar errado.

**Atomic Design.** Contei 5 variantes de botão (primary, outline, ghost, outline-inverse, link) e todas estão declaradas na spec. Nenhum botão órfão. Bom.

**Inconsistência de sistema.** `ESTRUTURAL` · Existem **dois desenhos diferentes de check** no produto: o traço fino do logo, e o selo circular serrilhado ao lado do nome do pro. São o mesmo significado (verificado) com dois desenhos. Um dos dois tem que morrer, e deve ser o selo, porque o check do logo é o ativo de marca.

---

# PILAR 8 · Acessibilidade completa

## Contraste medido nos mockups

Medi os botões reais das imagens em vez de confiar na especificação:

```
ELEMENTO                             COR MEDIDA   BRANCO EM CIMA   VEREDITO
Footer, botao "Post a job"           #05A39A          3,13:1        🔴 FALHA
Mobile, botao "Find pros"            #079989          3,54:1        🔴 FALHA
Mobile, botao "Continue"             #03877C          4,41:1        🔴 FALHA (por pouco)
Mobile, botao "Get quotes up to 5"   #037D74          5,01:1        ✅ AA
Become a pro, eyebrow "HOW PAYING"   #25BAC0          2,37:1        🔴 FALHA
Home, link "See all pros"            #229587          3,67:1        🔴 FALHA
                                                   minimo AA = 4,5:1
```

**Cinco dos seis reprovam.** Isso não é defeito do gerador de imagem, é a prova de por que o `design-tokens.json` existe: se alguém pegar a cor a olho do mockup para escrever o código, o produto nasce inacessível. Em implementação, `teal-600` para preenchimento e `teal-700` para texto resolvem todos os seis de uma vez.

`COSMÉTICO` · O fundo do Footer é `#10171C`, e o `ink` do sistema é `#171E22`. É uma cor que não existe na paleta. Ou vira `neutral-950` declarado, ou normaliza para `ink`.

## Demais critérios

| Critério | Status |
|---|---|
| Cor como único sinal | ✅ O estado selecionado do wizard tem borda **e** check. Correto. |
| Alvo de toque 44px | ✅ Mobile. ⚠️ Desktop: os chips de 36px de altura estão abaixo em telas híbridas com toque. |
| Foco visível | ❌ Nenhum mockup mostra. Declarado na spec, precisa de verificação em código. |
| Ordem de foco | ❌ Não verificável em imagem. Ponto de atenção no wizard, onde o rail vem antes do conteúdo no DOM mas depois na leitura. |
| Texto alternativo | ❌ Não aplicável em mockup. As fotos de pro são informativas e exigem alt descritivo. |
| Zoom 200% | ❌ Não testado. Risco maior: a faixa de estatísticas da Become a pro e o `FactRow` do perfil. |
| prefers-reduced-motion | ❌ Não verificável. Declarado na spec. |
| `lang` correto | ⚠️ Quando o ES entrar, sem `lang="es"` o leitor de tela lê espanhol com fonema inglês. |

---

# 🚀 Veredicto do Especialista

**O maior problema não é visual, é de dados.** As dez telas estão consistentes em cor, tipografia e ritmo de espaçamento em um grau que raramente se consegue com geração de imagem. O que não está consistente é o **conteúdo**: Darnell Carter é pintor, encanador e eletricista dependendo da tela, os preços do mesmo pro variam em três valores, e a copy do hero é uma no desktop e outra no mobile. Num demo clicável isso é o tipo de coisa que a pessoa nota em trinta segundos de navegação, e aí a percepção deixa de ser "produto pronto" e vira "protótipo montado às pressas". A correção é barata agora e cara depois: uma fonte única para dados e uma fonte única para strings.

**O segundo maior é a frase do café.** *"A credit costs less than a coffee"* é a única promessa de preço da página que fala com o pro, e ela é imprecisa: o crédito custa menos que um café, mas responder a um job consome vários créditos. A página inteira foi construída sobre honestidade radical como diferencial contra o concorrente, e essa linha é o único ponto onde a honestidade escorrega. Se o pro descobre a diferença no primeiro extrato, você perde a única vantagem que tinha.

**Impacto estimado se corrigido.** A coerência de dados não move métrica de usuário, move percepção de qualidade em apresentação, que é o objetivo declarado do demo. A precisão da frase de preço move retenção de pro, que no modelo pay-per-lead é a variável que decide se a unidade econômica fecha. E a correção de contraste (cinco de seis botões reprovando) evita a categoria de risco jurídico mais provável de um produto de consumo nos Estados Unidos.

**Prioridade de execução.** Primeiro o `seed-data.json` e o arquivo de strings, porque eles bloqueiam qualquer implementação. Segundo a reescrita da linha de crédito, porque ela é posicionamento e não texto. Terceiro os estados vazios da lista, porque o produto vai passar os primeiros meses inteiros neles. O resto é implementação normal.

## Contagem por severidade

```
ESTRUTURAL  (voltar ao passo 3 antes de implementar)     8
GRAVE       (corrigir antes de ir ao ar)                 6
AJUSTE      (implementação normal)                       9
```

## ⚠️ Veredicto de gate

**Há achados estruturais. Voltar ao passo 3 antes de implementar.**

Os oito estruturais são: dados de exemplo incoerentes, copy divergente entre plataformas, a frase do crédito, o componente `Chip` com duas linguagens não declaradas, a hierarquia invertida na Become a pro, a ausência total de estados vazio e erro, os dois desenhos de check, e a identidade visual ancorada num elemento (o díptico) que não sobrevive ao mobile.

Nenhum deles exige refazer mockup. Todos são correção de spec. É meia hora de trabalho agora contra uma refatoração depois.
