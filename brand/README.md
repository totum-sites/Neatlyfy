# Neatlyfy · Kit de Marca

**v2.0 · 2026-08-30** · Gerado a partir de `Logo/Logo oficial .svg`, recolorido para o design system v2

> **Mudanca de cor da marca (2026-08-30).** O sistema visual foi trocado pelo
> Mintlify-inspired (ver `spec/design-tokens.json` v2.0.0) e o simbolo foi
> recolorido junto, por decisao do dono da marca. A regra "nao trocar o teal
> por outro verde" que existia na v1.0 foi explicitamente revogada.
>
> | | v1.0 | v2.0 |
> |---|---|---|
> | massa do simbolo | teal `#08A696` / `#169e8c` | verde profundo `#0fa76e` |
> | acento do simbolo | azul `#2164aa` | verde assinatura `#18E299` |
> | wordmark | carvao `#171E22` | ink `#0d0d0d` |
> | simbolo na inverse | branco `#f3f3f4` | verde assinatura `#18E299` |
>
> Por que a massa ficou no verde PROFUNDO e nao no assinatura: `#18E299` mede
> 1.70:1 sobre branco. Um simbolo solido nesse tom fica lavado na navbar. O
> assinatura entra como acento, que e o papel que o sistema lhe da.
>
> Correcao de fato: a v1.0 afirmava que o vetor oficial "nao contem azul".
> Contem — `#2164aa`, numa das tres formas do simbolo. A afirmacao vinha de
> outro arquivo de logo, nao deste.
>
> **Pendencia:** `kit-contact-sheet.png` e um render e ainda mostra o teal da
> v1.0. Precisa ser regerado em ferramenta de design — nao da para recolorir
> um PNG achatado com confianca.

---

## O que tem aqui

```
neatlyfy-logo.svg                    lockup horizontal        USO PRINCIPAL
neatlyfy-logo-inverse.svg            idem, para fundo escuro
neatlyfy-logo-stacked.svg            lockup empilhado         uso institucional
neatlyfy-logo-stacked-inverse.svg    idem, para fundo escuro
neatlyfy-mark.svg                    só a marca
neatlyfy-mark-inverse.svg            só a marca, fundo escuro
favicon.svg                          quadrado ink com marca branca
app-icon.svg                         idem, com safe zone de PWA

png/
  neatlyfy-logo@2x.png               900px
  neatlyfy-logo-inverse@2x.png       900px sobre ink
  neatlyfy-logo-stacked@2x.png       600px
  neatlyfy-mark@2x.png               400px
  neatlyfy-mark-inverse@2x.png       400px
  favicon-16.png / -32 / -48
  apple-touch-icon-180.png
  icon-192.png / icon-512.png        PWA
```

---

## Três decisões que eu tomei e o porquê

### 1. O lockup horizontal virou o principal

O arquivo que você mandou é empilhado (marca em cima, wordmark embaixo). Mas **todos os 10 mockups mostram a marca à esquerda do wordmark**, na navbar. Um lockup empilhado numa navbar de 72px força a marca a 20px de altura, e aí ela some.

Então eu construí o horizontal a partir dos mesmos vetores, com proporção calculada: altura da marca = 1,25 × altura do wordmark, e o vão entre os dois = 20% da largura da marca. Testei em 40px de altura e continua legível.

O empilhado fica para uso institucional: apresentação, papelaria, tela de carregamento.

### 2. O favicon tem fundo sólido, e isso não é escolha estética

Testei a marca em traço fino direto em 16px. **Some.** O traço fica com menos de um pixel de espessura e o antialias transforma a casa numa mancha cinza.

A solução é a padrão da indústria: quadrado sólido `ink` com a marca em branco. A massa escura dá a silhueta que o olho reconhece na aba do navegador, e o verde do check ainda aparece.

Na folha de contato você vê os cinco tamanhos lado a lado. Em 16px é apertado mas funciona. Abaixo disso, nada funciona.

### 3. Unifiquei três carvões em um

O `Logo oficial .svg` traz três cinzas quase idênticos: `#171E22`, `#181F23` e `#1D2327`. É resíduo de exportação do Illustrator, não decisão de design. Ninguém enxerga a diferença, mas três valores no arquivo viram três tokens no código e três respostas quando alguém perguntar "qual é o preto da marca".

Tudo aqui usa `#171E22`. **Vale pedir pro designer unificar no arquivo fonte também**, senão a próxima exportação traz os três de volta.

---

## Um defeito que eu encontrei no arquivo original

A haste do "l" de neatlyfy **não é um path, é um `<rect>` rotacionado** em 89,99 graus:

```xml
<rect class="st3" x="452.8" y="490.9" width="133.3" height="17.8"
      transform="translate(19.5421 1019.1765) rotate(-89.9935)"/>
```

Funciona, renderiza certo, mas é frágil: qualquer ferramenta que processe só `<path>` vai comer a letra e o logo vira "neat yfy". Aconteceu comigo na primeira tentativa deste kit.

Também é suspeito o ângulo: `-89.9935` em vez de `-90`. São 0,0065 grau de desalinhamento, invisível a olho, mas significa que a haste está torta e que o arquivo veio de traçado automático em algum ponto, não de desenho.

**Recomendação:** pedir ao designer para converter o rect em path e corrigir o ângulo para 90 exatos. Não é urgente, o kit aqui já está correto. É higiene do arquivo fonte.

---

## Regras de uso

**Espaço de respiro.** Mínimo igual à altura da casa, em volta de todo o lockup. Já está embutido no viewBox como padding de 14 unidades.

**Tamanho mínimo.**

```
lockup horizontal    28px de altura
marca sozinha        20px
favicon              16px, e só na versão com fundo sólido
```

**Fundo.** Versão normal em branco (o sistema v2 não tem mais o `paper` bege). Versão inverse em `ink #0d0d0d` ou sobre fotografia com scrim. Nunca a versão normal direto sobre foto: o ink some no escuro e o verde reprova contraste no claro.

**O check é sempre verde.** Na versão normal ele é o verde assinatura `#18E299` sobre a massa em `#0fa76e`; na inverse o símbolo inteiro é `#18E299`, que sobre o ink mede 11.7:1. É o único elemento constante da marca, e é o que faz o reconhecimento.

**Proibido:** esticar, mudar a proporção entre marca e wordmark, trocar os verdes por cores fora da escala `brand` de `spec/design-tokens.json`, aplicar sombra, contorno, gradiente ou brilho, girar, e usar a marca dentro de um círculo (a casa já tem silhueta própria, o círculo compete com ela).

---

## HTML de referência

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#171E22">
```

```json
{
  "name": "Neatlyfy",
  "short_name": "Neatlyfy",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ],
  "theme_color": "#171E22",
  "background_color": "#FAFAF8",
  "display": "standalone"
}
```

---

## O que ainda falta

```
❌ og-image 1200x630        cartão de link em rede social. Precisa de direção de arte,
                            não é só o logo num fundo
❌ favicon.ico              formato legado para IE e alguns leitores de feed. Gera-se
                            dos PNGs 16/32/48 quando houver necessidade real
❌ versão monocromática     para gravação, bordado e fax. Só quando precisar
❌ arquivo fonte corrigido  rect do "l" virando path, três carvões virando um
```
