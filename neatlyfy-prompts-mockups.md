# Neatlyfy · Prompts de Mockup para ChatGPT

**Versão:** 1.1 · 2026-08-01
**Etapa:** Passo 2 do Totum Blueprint (Referência visual)

---

# ⚠️ LEIA ISTO PRIMEIRO: a ordem exata e o que anexar

A seção **PARTE A** abaixo é **sua documentação**. Não cole no ChatGPT. Se colar, ele tenta desenhar uma tabela de cores.

O que você cola no ChatGPT é só a **PARTE B**, nesta ordem:

| # | O que você cola | O que você ANEXA junto |
|---|---|---|
| 1 | Abra um chat **novo** no ChatGPT | nada |
| 2 | BLOCO DE CALIBRAGEM | `Logo teste 3 .png` |
| 3 | PROMPT 1 · Home | `Logo teste 3 .png` |
| 4 | PROMPT 2 · Categories | `Logo teste 3 .png` + **a Home que saiu no passo 3** |
| 5 | PROMPT 3 · Request wizard | `Logo teste 3 .png` + a Home |
| 6 | PROMPT 4 · Lista de pros | `Logo teste 3 .png` + a Home |
| 7 | PROMPT 5 · Perfil do pro | `Logo teste 3 .png` + a Home |
| 8 | PROMPT 6 · Become a pro | `Logo teste 3 .png` + a Home |

## 🚫 O que NÃO anexar

**Não anexe o `ref 1.jpg`.** Aquilo é um dashboard escolar genérico, paleta indigo, sidebar roxa, produto totalmente diferente. Se você jogar aquilo no chat, o modelo vai puxar a cor errada e a estrutura errada, e você vai gastar geração atrás de geração tentando desfazer. Ele não descreve nenhuma tela de marketplace.

**Não anexe o `Logo Neatlyfy.svg` nem os outros PNGs de teste.** Eles são marcas diferentes entre si. Anexar duas versões do logo faz o modelo misturar as duas e inventar uma terceira.

**Um logo só, sempre o mesmo: `Logo teste 3 .png`.**

## Por que anexar a Home nas 5 seguintes

A partir do Prompt 2, junto com o texto do prompt, escreva esta linha antes de mandar:

```
Match the visual language of the attached reference exactly: same palette, same
typography, same spacing rhythm, same photographic grade, same button style.
```

Isso é o que faz as 6 imagens parecerem o mesmo produto em vez de 6 sites diferentes. Sem isso, o modelo deriva um pouco a cada geração e na quarta você não reconhece mais a marca.

**Consequência prática: só avance depois que a Home estiver boa.** Ela é a régua das outras cinco. Se a Home sair torta e você seguir, você propaga o erro seis vezes.

**Cada um dos 6 prompts é completo por si só.** Você não precisa montar nada, não precisa juntar pedaço, não precisa lembrar de colar cor nenhuma. É copiar o bloco inteiro entre as aspas e mandar.

---
---

# PARTE A · Sua documentação (NÃO colar no ChatGPT)

## Sistema de marca travado

Os dois primeiros valores foram **medidos pixel a pixel** do arquivo `Logo teste 3 .png`, que é a versão escolhida. O resto foi derivado dali com verificação de contraste WCAG. Isto não é estimativa.

```
TOKEN         HEX        ORIGEM        CONTRASTE          USO
ink           #161D21    medido        16,3:1 no paper    texto, ícones, superfície escura
teal          #05A595    medido        2,95:1 no paper    APENAS gráfico: ícone, check, borda,
                                                          traço. NUNCA texto em fundo claro
teal-800      #048477    derivado      4,59:1 c/ branco   botões primários, texto teal em claro
teal-50       #E6F5F3    derivado      -                  fundo de estado selecionado
paper         #FAFAF8    definido      -                  fundo de página
surface       #F1F4F3    definido      -                  cards, inputs
hairline      #E2E7E6    definido      -                  bordas de 1px
grey-700      #4A5A5D    derivado      6,90:1             texto secundário
grey-600      #5C6B6E    derivado      5,31:1             legenda, metadado
amber         #B45309    definido      4,81:1             estrelas de avaliação, só isso
```

**Regra dura de cor:** o teal da marca (`#05A595`) reprova em acessibilidade como texto sobre fundo claro. Ele é cor de desenho, não de leitura. Todo botão, link e texto teal usam `teal-800` (`#048477`). Sobre fundo escuro (`ink`), o teal puro pode ser texto: dá 5,54:1.

**Não existe azul na marca.** O logo escolhido é carvão mais teal. Qualquer azul que aparecer nas imagens é erro do modelo.

**Tipografia:** Montserrat. Wordmark em Regular, slogan em Medium, caixa alta, tracking 0.28em. É a equivalência gratuita mais próxima do Avenir Next. A fonte do logo foi sintetizada por IA, então não existe arquivo original.

**Slogan:** o logo traz `ENCONTRE. CONFIE. CONTRATE.` em português, mas o mercado é EN-US. A tradução direta é **`FIND. TRUST. HIRE.`** Ver Questões em Aberto no fim.

---
---

# PARTE B · O que você cola no ChatGPT

## BLOCO DE CALIBRAGEM (cole primeiro, uma vez só)

```
You are art-directing a series of high-fidelity desktop web UI design comps for a brand
called Neatlyfy.

Neatlyfy is a US home services marketplace. Pilot market: Miami, Florida. Homeowners
describe a job, get matched with vetted local pros, and compare quotes for free.
Tone: calm, premium, honest, editorial. The opposite of a cluttered lead-gen site.

I will send you six page prompts, one at a time. Each one is a separate 16:9 landscape
image. They must all read as the same product, so hold this brand world across all six:

PALETTE, locked, never invent colors:
  ink charcoal   #161D21   text, icons, dark surfaces
  brand teal     #05A595   graphic accents only: check icons, rules, strokes
  action teal    #048477   primary buttons with white labels, and teal text
  pale teal      #E6F5F3   selected-state fill
  paper          #FAFAF8   page background
  surface        #F1F4F3   cards and inputs
  hairline       #E2E7E6   1px borders
  grey           #4A5A5D   secondary text
  amber          #B45309   star rating icons only
No blue. No purple. No mesh or rainbow gradient. No neon glow.

TYPOGRAPHY: geometric grotesk, Montserrat. Tight tracking on headlines, strong scale
contrast, sentence case. No all-caps shouting except tiny eyebrow labels.

LOGO LOCKUP: a thin-stroke charcoal outline of a house with an open right side, and a
teal checkmark rising out of it, beside the lowercase wordmark "neatlyfy" in charcoal.

SHAPE: 12px radius on cards, 8px on buttons and inputs. Shadows almost absent.
Separate content with 1px hairlines, not heavy boxes.

RENDER: flat full-bleed render of the web page itself. No browser chrome, no address
bar, no laptop or phone mockup, no device frame, no drop shadow around the page, no
desk background. The image IS the web page, edge to edge.

PHOTOGRAPHY: real, warm, natural-light documentary photography of American home-service
professionals and homeowners in Florida. Mixed ethnicity. Honest and unposed. Never
stock-photo people smiling at the camera with folded arms. Graded warm and slightly
desaturated to sit inside the palette.

BANNED: purple or blue AI gradients, glassmorphism, floating blobs and orbs, fake
dashboards with meaningless charts, three identical feature cards in a row, giant
outline numbers used as decoration, glowing edges, cramped layouts with no whitespace.

All text in every image must be real, readable, correctly spelled English.
Never lorem ipsum.

Confirm you have this, then wait for my first page prompt.
```

---

## PROMPT 1 · Home

```
Generate a 16:9 landscape desktop web UI design comp. Flat full-bleed render of the page
itself: no browser chrome, no address bar, no device mockup, no drop shadow, no
background desk. The image IS the web page.

BRAND: Neatlyfy, a US home services marketplace. Pilot market Miami, Florida. Homeowners
describe a job and get quotes from vetted local pros. Tone: calm, premium, honest,
editorial.

PALETTE LOCKED, do not invent colors:
  ink charcoal   #161D21   text, icons, dark surfaces
  brand teal     #05A595   graphic accents only: check icons, rules, strokes
  action teal    #048477   primary buttons with white labels, teal text
  pale teal      #E6F5F3   selected-state fill
  paper          #FAFAF8   page background
  surface        #F1F4F3   cards and inputs
  hairline       #E2E7E6   1px borders
  grey           #4A5A5D   secondary text
  amber          #B45309   star rating icons only
No blue. No purple. No mesh or rainbow gradient. No neon glow.

TYPOGRAPHY: geometric grotesk, Montserrat. Tight tracking on headlines, strong scale
contrast, sentence case.

LOGO LOCKUP: a thin-stroke charcoal outline of a house with an open right side, and a
teal checkmark rising out of it, beside the lowercase wordmark "neatlyfy" in charcoal.

SHAPE: 12px radius on cards, 8px on buttons and inputs. Shadows almost absent. Separate
content with 1px hairlines, not heavy boxes.

PHOTOGRAPHY: real, warm, natural-light documentary photography of Americans in Florida.
Mixed ethnicity. Honest and unposed. Never stock-photo people smiling at the camera.

BANNED: purple or blue AI gradients, glassmorphism, floating blobs, fake dashboards,
three identical feature cards in a row, giant outline numbers as decoration, glowing
edges, cramped layouts. All text must be real, correctly spelled English.

PAGE: Home.

NAVBAR: slim, white, logo top-left. Links "Find a Pro / Categories / How it works /
Become a Pro". On the right: a small "EN | ES" text toggle, a ghost "Sign in" link, and
one solid teal button "Post a job".

HERO, composition anchor centered-low over a full-bleed photograph. Do NOT use the
text-left / image-right layout. The hero photograph fills the hero area edge to edge:
a warm natural-light documentary photograph of an American house painter and a homeowner
talking inside a bright Miami home, mid-morning light, honest and unposed, graded warm
and slightly desaturated. A soft dark tonal scrim covers the lower half so text reads
cleanly against it.

Over the lower 45 percent of the photo, centered:
  - white headline, large and tight: "Find a pro, not a headache."
  - one line of smaller white supporting text: "Tell us the job. Get real quotes from
    vetted pros near you. It is free."
  - one wide white search bar, 8px radius, containing a small magnifier icon, the
    placeholder "What do you need help with?", and a solid teal button "Find pros"
  - below the bar, one row of small ghost pill chips with white hairline borders:
    Cleaning · Handyman · Plumbing · Electrical · Painting

At the very bottom edge of the frame, show the top sliver of the next section on paper
background: three quiet items in a row separated by thin vertical hairlines, reading
"Every pro background checked", "4.8 average rating", "Miami, FL".

Generous whitespace. Calm, premium, editorial, uncluttered.
```

---

## PROMPT 2 · Categories

```
Generate a 16:9 landscape desktop web UI design comp. Flat full-bleed render of the page
itself: no browser chrome, no address bar, no device mockup, no drop shadow, no
background desk. The image IS the web page.

BRAND: Neatlyfy, a US home services marketplace. Pilot market Miami, Florida. Tone: calm,
premium, honest, editorial.

PALETTE LOCKED, do not invent colors:
  ink charcoal   #161D21   text, icons, dark surfaces
  brand teal     #05A595   graphic accents only
  action teal    #048477   primary buttons with white labels, teal text
  paper          #FAFAF8   page background
  surface        #F1F4F3   cards and inputs
  hairline       #E2E7E6   1px borders
  grey           #4A5A5D   secondary text
No blue. No purple. No mesh or rainbow gradient. No neon glow.

TYPOGRAPHY: geometric grotesk, Montserrat. Tight tracking, strong scale contrast,
sentence case.

LOGO LOCKUP: a thin-stroke charcoal outline of a house with an open right side, and a
teal checkmark rising out of it, beside the lowercase wordmark "neatlyfy" in charcoal.

SHAPE: 12px radius on cards, 8px on buttons. Shadows almost absent. Separate content with
1px hairlines, not heavy boxes.

BANNED: purple or blue AI gradients, glassmorphism, floating blobs, three identical
feature cards in a row, glowing edges, cramped layouts. All text must be real, correctly
spelled English.

PAGE: Categories. Quiet paper background. No photo background except one tile.
Composition anchor: top-left lead with support bottom-right.

Same slim white navbar as the rest of the site.

TOP-LEFT: tiny grey breadcrumb "Home / Categories", then a large charcoal headline
"Every job around the house." and one grey line "Seven categories. Every pro is
background checked before they can quote." To the right of that heading block, a compact
search input on surface grey with a magnifier icon and the placeholder "Search a service".

BELOW: an asymmetric editorial grid of exactly seven category tiles. Deliberately NOT
seven identical boxes.
  - The first tile, "Cleaning", is large and spans two columns. It contains a real
    cropped photograph of a bright tidy kitchen counter being wiped down, with the label
    "Cleaning" and a small count "184 pros" set in white over the lower edge of the photo.
  - The other six tiles are calm flat cards on surface grey, each with a thin charcoal
    line icon, a category name, and a small grey pro count:
      Handyman 142 pros · Plumbing 96 pros · Electrical 88 pros ·
      Painting 74 pros · Landscaping 121 pros · Moving 63 pros
  - Two of the small cards carry a tiny teal outline pill reading "Popular".

BOTTOM: one calm full-width strip on charcoal #161D21 with white text reading "Not sure
which one you need? Describe the job and we will match you.", plus one small outlined
white button labeled "Describe my job".

Generous even spacing between blocks. Swiss discipline, breathable, premium.
```

---

## PROMPT 3 · Request wizard (passo 3 de 4)

```
Generate a 16:9 landscape desktop web UI design comp. Flat full-bleed render of the page
itself: no browser chrome, no address bar, no device mockup, no drop shadow, no
background desk. The image IS the web page.

BRAND: Neatlyfy, a US home services marketplace. Pilot market Miami, Florida. Tone: calm,
premium, honest, editorial.

PALETTE LOCKED, do not invent colors:
  ink charcoal   #161D21   text, icons, dark surfaces
  brand teal     #05A595   graphic accents only
  action teal    #048477   primary buttons with white labels
  pale teal      #E6F5F3   selected-state fill
  paper          #FAFAF8   page background
  hairline       #E2E7E6   1px borders
  grey           #4A5A5D   secondary text
No blue. No purple. No mesh or rainbow gradient. No neon glow.

TYPOGRAPHY: geometric grotesk, Montserrat. Tight tracking, strong scale contrast,
sentence case.

SHAPE: 8px radius on rows and buttons. Shadows almost absent.

BANNED: purple or blue AI gradients, glassmorphism, floating blobs, illustrations,
decorative shapes, cramped layouts. All text must be real, correctly spelled English.

PAGE: Request wizard, step 3 of 4. This is a focused distraction-free flow screen, NOT a
marketing page. No navbar. No footer.

Composition anchor: color-blocked diptych. The left 38 percent of the frame is a flat
charcoal #161D21 field. The right 62 percent is paper #FAFAF8.

LEFT CHARCOAL PANEL, small and calm, in white and grey:
  - at the top, the lowercase "neatlyfy" logo lockup with the teal checkmark, in white
  - far below it, a quiet vertical step rail, one item per line:
      teal filled dot    "Service    Interior painting"
      teal filled dot    "Location   Coral Gables, FL"
      white hollow ring  "Timing"      (current step, label in white)
      dim grey ring      "Details"
  - at the very bottom, a tiny grey line: "Takes about 90 seconds"

RIGHT PAPER PANEL, centered, very generous whitespace:
  - a thin 2px progress bar near the top, filled 75 percent in teal, with small grey text
    to its right reading "Step 3 of 4"
  - large charcoal headline: "When do you need it?"
  - one grey line: "This helps pros tell you who is actually available."
  - four wide stacked selectable rows, 8px radius, 1px hairline border, each with a thin
    charcoal line icon on the left, a bold charcoal label and a lighter grey description:
      "As soon as possible    /   Within 24 hours"
      "This week              /   Flexible, but soon"
      "This month             /   Planning ahead"
      "Just getting a price   /   No date yet"
  - the second row, "This week", is in the selected state: 1px teal border, pale teal
    #E6F5F3 fill, and a small teal check circle on its right edge
  - below the rows: a ghost text link "Back" on the left, and a solid teal button
    "Continue" on the right

Calm, surgical, lots of air. No decoration, no illustration, no floating shapes.
```

---

## PROMPT 4 · Lista de profissionais

```
Generate a 16:9 landscape desktop web UI design comp. Flat full-bleed render of the page
itself: no browser chrome, no address bar, no device mockup, no drop shadow, no
background desk. The image IS the web page.

BRAND: Neatlyfy, a US home services marketplace. Pilot market Miami, Florida. Tone: calm,
premium, honest, editorial.

PALETTE LOCKED, do not invent colors:
  ink charcoal   #161D21   text, icons, dark surfaces
  brand teal     #05A595   graphic accents only: check icons, rules
  action teal    #048477   primary buttons with white labels, teal text
  paper          #FAFAF8   page background
  surface        #F1F4F3   cards and inputs
  hairline       #E2E7E6   1px borders
  grey           #4A5A5D   secondary text
  amber          #B45309   star rating icons only
No blue. No purple. No mesh or rainbow gradient. No neon glow.

TYPOGRAPHY: geometric grotesk, Montserrat. Tight tracking, strong scale contrast,
sentence case.

LOGO LOCKUP: a thin-stroke charcoal outline of a house with an open right side, and a
teal checkmark rising out of it, beside the lowercase wordmark "neatlyfy" in charcoal.

SHAPE: 12px radius on cards, 8px on buttons. Shadows almost absent. Separate rows with
1px hairlines, not heavy boxes.

PHOTOGRAPHY: real documentary portrait photography of American tradespeople, mixed
ethnicity, natural light, honest and unposed. Never stock-photo grins.

BANNED: purple or blue AI gradients, glassmorphism, floating blobs, fake maps, heavy
shadows, card overload, cramped layouts. All text must be real, correctly spelled English.

PAGE: Search results, a list of professionals. A dense but ordered functional product
screen. Archive-and-dossier feeling: indexed rows, captions, understated authority. Calm
paper background, no photo background.

Slim white navbar at the top. Below it a sticky filter row on paper with small toggle
pills with 1px hairline borders: "Available this week", "Background checked", "Licensed",
"Rating 4.5+", "Price". On the right of that row, a small text dropdown "Sort: Best match".

Composition anchor: left two-thirds results, right third a quiet sticky panel.

LEFT COLUMN:
Small charcoal heading "Interior painting near Coral Gables, FL" with grey subtext
"9 pros can quote this job". Below it, a vertical stack of three wide horizontal pro rows
separated by thin hairlines rather than heavy boxes. Each row, left to right:
  - a 72px rounded-square real documentary portrait photograph of an American tradesperson
  - a block with the pro name in charcoal bold plus a small teal check icon, one grey
    descriptive line, a row of two tiny outline pills such as "Background checked" and
    "Licensed", and a small row of amber stars with a rating number and grey review count
  - on the far right of the row, right-aligned: a charcoal bold price line like
    "From $340", a small grey line "Usually replies in 30 min", and one outlined charcoal
    button "View profile"
The first row carries a small charcoal pill in its top-right corner reading "Top pro".

RIGHT COLUMN:
A calm sticky card on surface grey with a small heading "Your request" and four short
label and value rows:
    "Service    Interior painting"
    "Where      Coral Gables, FL"
    "When       This week"
    "Rooms      2"
then a thin hairline and a solid teal button "Get quotes from all 9".
Below that card, a small quiet grey note: "Pros pay to quote. You never do."

Breathable, ordered, editorial. No map, no heavy shadows, no card overload.
```

---

## PROMPT 5 · Perfil do profissional

```
Generate a 16:9 landscape desktop web UI design comp. Flat full-bleed render of the page
itself: no browser chrome, no address bar, no device mockup, no drop shadow, no
background desk. The image IS the web page.

BRAND: Neatlyfy, a US home services marketplace. Pilot market Miami, Florida. Tone: calm,
premium, honest, editorial.

PALETTE LOCKED, do not invent colors:
  ink charcoal   #161D21   text, icons, dark surfaces
  brand teal     #05A595   graphic accents only: check icons, rules
  action teal    #048477   primary buttons with white labels, teal text
  paper          #FAFAF8   page background
  surface        #F1F4F3   cards and inputs
  hairline       #E2E7E6   1px borders
  grey           #4A5A5D   secondary text
  amber          #B45309   star rating icons only
No blue. No purple. No mesh or rainbow gradient. No neon glow.

TYPOGRAPHY: geometric grotesk, Montserrat. Tight tracking, strong scale contrast,
sentence case.

LOGO LOCKUP: a thin-stroke charcoal outline of a house with an open right side, and a
teal checkmark rising out of it, beside the lowercase wordmark "neatlyfy" in charcoal.

SHAPE: 12px radius on cards, 8px on buttons. Shadows almost absent. Separate content with
1px hairlines.

PHOTOGRAPHY: real, warm, natural-light documentary photography of American tradespeople
and finished work in Florida. Honest and unposed. Never stock-photo grins.

BANNED: purple or blue AI gradients, gradient cover banners, glassmorphism, floating
blobs, badge spam, fake dashboards, cramped layouts. All text must be real, correctly
spelled English.

PAGE: Professional profile.
Composition anchor: image-as-canvas at the top, then an asymmetric two-column body.
Do NOT use a gradient cover banner.

Slim white navbar at the top with the neatlyfy logo lockup on the left.

TOP BAND: a wide full-bleed real documentary photograph of finished interior painting
work in a bright Florida home, warm natural light, cropped as a short cinematic strip
about one quarter of the frame height, graded to the palette.

Overlapping the bottom edge of that strip, on the left: a 96px circular real portrait
photograph of a calm American tradesman in work clothes, with a thin white ring around it.
Beside the portrait, on paper background:
  - "Marcus Ellery" large in charcoal with a small teal verified check icon
  - one grey line: "Ellery Painting Co.  ·  Coral Gables, FL"
  - one quiet row of facts separated by thin vertical hairlines: amber stars with "4.9",
    grey "127 reviews", grey "198 jobs done", grey "Pro since 2021"

LEFT COLUMN, generous whitespace between blocks:
  - "About" with two short readable paragraphs of real English about interior and
    exterior painting and cabinet refinishing
  - "What I do" with a two-column list separated by hairlines:
      Interior painting      From $340
      Exterior painting      From $1,200
      Cabinet refinishing    From $900
      Drywall repair         From $180
  - "Recent work" with three real cropped photographs of finished paint work arranged in
    a staggered editorial layout, NOT three identical squares
  - "Reviews" with two calm entries, each with a small initial avatar circle, reviewer
    name, amber stars, grey date, and two lines of believable English review text

RIGHT COLUMN: one sticky card on surface grey with a 1px hairline border:
  - small grey label "Free to ask"
  - charcoal line "Tell Marcus about your job"
  - solid teal button "Request a quote"
  - outlined charcoal secondary button "Message"
  - thin hairline
  - three tiny rows with small charcoal line icons: "Background checked",
    "License verified · FL", "Replies in about 30 min"

Calm, trustworthy, editorial. Lots of air.
```

---

## PROMPT 6 · Become a pro

```
Generate a 16:9 landscape desktop web UI design comp. Flat full-bleed render of the page
itself: no browser chrome, no address bar, no device mockup, no drop shadow, no
background desk. The image IS the web page.

BRAND: Neatlyfy, a US home services marketplace. Pilot market Miami, Florida. This
particular page speaks to tradespeople, so the tone is direct, honest and slightly
tougher than the consumer pages. It is the darkest moment of the whole site.

PALETTE LOCKED, do not invent colors:
  ink charcoal   #161D21   text, icons, dark surfaces
  brand teal     #05A595   graphic accents only: check icons, eyebrow labels on dark
  action teal    #048477   primary buttons with white labels
  paper          #FAFAF8   page background
  hairline       #E2E7E6   1px borders
  grey           #4A5A5D   secondary text
No blue. No purple. No mesh or rainbow gradient. No neon glow.

TYPOGRAPHY: geometric grotesk, Montserrat. Tight tracking, strong scale contrast,
sentence case, except one tiny all-caps eyebrow label.

LOGO LOCKUP: a thin-stroke outline of a house with an open right side, and a teal
checkmark rising out of it, beside the lowercase wordmark "neatlyfy". White version here.

SHAPE: 8px radius on buttons. Shadows almost absent. Separate items with 1px hairlines.

PHOTOGRAPHY: real, warm, natural-light documentary photography of American tradespeople
in Florida. Honest, unposed, slightly gritty. Never stock-photo grins.

BANNED: purple or blue AI gradients, glassmorphism, floating blobs, fake dashboards,
three identical cards in a row, cramped layouts. All text must be real, correctly
spelled English.

PAGE: Become a pro.
Composition anchor: bottom-left text over a full-bleed background photograph.
Background mode: full-bleed image with a deep charcoal tonal overlay.

The entire upper two thirds of the frame is one full-bleed documentary photograph of an
American electrician loading a work van at golden hour in Florida. Honest, unposed, warm
and slightly gritty, graded heavily toward charcoal so it reads almost monochrome, with
the brand teal as the only color accent anywhere in the frame.

At the top over the photo, a slim transparent navbar: the neatlyfy logo lockup in white,
and on the right one small outlined white button "Sign in".

In the lower-left of the photo area, in white:
  - tiny teal uppercase eyebrow label: "FOR PROS"
  - large tight headline on two lines: "Stop chasing work. Let it come to you."
  - one light grey supporting line: "Set your trades, set your weekly budget, and only
    pay for the leads you choose to answer."
  - one solid teal button "Create your profile", with a small white ghost text link
    beside it reading "See how pricing works"

BELOW THE PHOTO, on paper background, one calm horizontal band with generous padding
containing three asymmetric items separated by thin vertical hairlines. NOT three
identical cards. The first item is visibly wider than the other two:
  - large charcoal "$0"   ·  bold "to join"          ·  grey "No subscription, no monthly fee."
  - large charcoal "9"    ·  bold "leads a week"     ·  grey "Median for active pros in Miami."
  - large charcoal "48h"  ·  bold "to get verified"  ·  grey "Background check and license review."

One single oversized teal checkmark motif appears once as a quiet graphic detail at the
far-right edge of the paper band, cropped by the frame.

Premium, honest, cinematic, breathable.
```

---
---

# PARTE C · Consertos rápidos

Modelos de imagem erram em coisas previsíveis. Não regenere do zero, mande só a correção seca:

| Sintoma | Correção pra colar |
|---|---|
| Apareceu azul | `Remove all blue. The only colors are charcoal #161D21, teal #05A595 and #048477, and neutrals.` |
| Texto embaralhado no logo | `Rewrite the wordmark as exactly "neatlyfy", all lowercase, one word, correctly spelled.` |
| Virou mockup de notebook | `Remove the laptop frame and the background. Render only the flat web page, edge to edge.` |
| Sombra pesada nos cards | `Remove card shadows. Separate content with 1px hairline borders instead.` |
| Ficou apertado | `Increase vertical spacing between all sections by 50 percent. Let the page breathe.` |
| Foto com cara de banco de imagem | `Replace the people photos with candid documentary photography. No one looking at the camera, no folded arms, no white teeth grins.` |
| Botão teal claro demais | `Primary buttons must use the darker teal #048477 with white text, not the light teal.` |
| Inventou seção que eu não pedi | `Remove any section not listed in the prompt. Keep only what I described.` |
| Saiu vertical em vez de horizontal | `Regenerate as a 16:9 landscape image.` |

---

# PARTE D · Questões em aberto

Coisas que o mockup não resolve e que precisam de decisão sua antes do Passo 3:

1. **O slogan.** `FIND. TRUST. HIRE.` é a tradução de `ENCONTRE. CONFIE. CONTRATE.` Funciona, mas "trust" é o elo fraco em inglês, porque não é uma ação que o usuário executa. Alternativas com mais força comercial: `FIND. COMPARE. HIRE.` ou `POST. COMPARE. HIRE.`

2. **As 7 categorias.** Cleaning, Handyman, Plumbing, Electrical, Painting, Landscaping, Moving. Isso derruba as 16 do doc anterior, que incluía Photography, Tutoring e Pet Care. Aquelas três não são serviço de casa e diluem a liquidez.

3. **A frase "Pros pay to quote. You never do."** É verdadeira no pay-per-lead e é uma arma contra o Thumbtack, mas expõe o modelo pro consumidor. Eu acho que expor gera confiança. Sua chamada.

4. **O toggle EN|ES.** Está mantido e eu concordo, mas nenhum mockup mostra a versão em espanhol. Se o espanhol for real e não decorativo, os textos crescem cerca de 20 por cento e isso quebra a largura dos botões.

5. **Foto de gente real.** Todos os mockups pedem fotografia documental. No MVP você não tem foto de pro nenhum. Decisão: banco de imagem licenciado, sessão própria em Miami, ou avatar ilustrado até ter pro real. Isso muda a linguagem visual inteira.

6. **O vetor do logo continua sujo.** O `Logo Neatlyfy.svg` é um autotrace com 27 paths, bordas serrilhadas e dois teals empilhados, e a geometria não bate com o `Logo teste 3` que a gente escolheu. Antes de codar, precisa ser redesenhado limpo.

---

# Próximo passo

Com os 6 mockups na mão, voltamos pro **Passo 3 do Blueprint (Estrutura)**, que é o gate: árvore de composição, tokens em DTCG e plano responsivo. Só depois disso é que se escreve código.

Manda as imagens de volta que eu audito uma por uma contra esta spec.
