# ⚠️ Neatlyfy · Alerta de Prova Social

**O que é este documento:** você pediu pra usar os números falsos nos mockups e ter um alerta do risco. Este é o alerta. Ele não é jurídico, é operacional: diz exatamente o que pode ficar, o que não pode, e onde fica o interruptor.

**Data:** 2026-08-01 · **Mercado:** Estados Unidos · **Status:** ativo até o produto ter dados reais

---

## Resumo em uma frase

Nos mockups e na apresentação, os números inventados são normais e ninguém liga. **No dia em que o site ficar público com esses números no ar, cada um deles vira uma infração autônoma da FTC**, com penalidade civil calculada por ocorrência.

---

## O que mudou nos EUA em 2024

A Federal Trade Commission publicou a **Rule on the Use of Consumer Reviews and Testimonials** (16 CFR Part 465), em vigor desde outubro de 2024. Antes disso, review falso era tratado como propaganda enganosa genérica e a punição dependia de processo caso a caso. Agora é regra específica, com penalidade civil por violação.

O que a regra proíbe diretamente:

- criar, comprar ou publicar review ou depoimento de alguém que não existe
- criar, comprar ou publicar review de quem não teve experiência real com o produto
- passar depoimento de funcionário, sócio ou parente como se fosse cliente sem revelar o vínculo
- inflar ou fabricar indicador de popularidade (contagem de usuários, de trabalhos, média de nota)

Não existe defesa de "era só placeholder". O que conta é o que estava na tela pública.

---

## O inventário: o que está falso hoje

| Onde | O que diz | Verdade hoje | Risco |
|---|---|---|---|
| Home, trust strip | `4.8 average rating` | zero avaliações | 🔴 alto |
| Home, trust strip | `Every pro background checked` | promessa de processo | 🟢 pode ficar |
| Home, trust strip | `Miami, FL` | verdade | 🟢 pode ficar |
| Categories | `184 pros`, `142 pros`, `96 pros`... | zero pros | 🔴 alto |
| Categories | `Popular` em duas categorias | sem dado de volume | 🟡 médio |
| Lista de pros | `9 pros can quote this job` | zero pros | 🔴 alto |
| Lista e perfil | `4.9 (128 reviews)` e afins | zero reviews | 🔴 alto |
| Perfil | `198 jobs done`, `Pro since 2021` | pro não existe | 🔴 alto |
| Perfil | 2 reviews com texto e nome | inventadas | 🔴 alto |
| Become a pro | `9 leads a week / Median for active pros in Miami` | zero pros ativos | 🔴 **o mais grave** |
| Become a pro | `48h to get verified` | é o seu SLA, não um resultado | 🟢 pode ficar |
| Become a pro | `$0 to join` | verdade | 🟢 pode ficar |
| Become a pro | 3 depoimentos com nome, ofício e cidade | pessoas inventadas | 🔴 alto |

**Por que o "9 leads a week" é o pior de todos.** Os outros enganam consumidor sobre qualidade. Esse engana **profissional sobre retorno financeiro**, para induzir cadastro num serviço pago. Isso sai da esfera de review falso e entra em promessa de ganho, que é a categoria que a FTC persegue com mais agressividade, porque encosta em franquia e oportunidade de negócio.

---

## A regra prática

**Pode ficar** o que é promessa de processo, não medição de resultado.

```
✅ "Every pro is background checked"     você controla, é a sua política
✅ "48h to get verified"                 é o seu SLA
✅ "$0 to join"                          é o seu preço
✅ "Free to post"                        é o seu preço
✅ "Pros pay to quote. You never do."    é o seu modelo
```

**Não pode ficar** o que é contagem, média ou resultado de outra pessoa.

```
🔴 qualquer número de pros
🔴 qualquer número de jobs
🔴 qualquer média de nota
🔴 qualquer review ou depoimento
🔴 qualquer promessa de leads ou de faturamento
```

O teste é simples: **se o número muda quando alguém usa o produto, ele não pode ser inventado.**

---

## Onde fica o interruptor

Isto não é "lembrar de tirar antes de subir". Lembrar falha. A trava tem que estar no código.

No `seed-data.json`, todo dado dessa natureza está com `mock: true` e valor `null`:

```json
"socialProof": {
  "totalPros":     { "value": null, "fallbackText": "Every pro background checked", "mock": true },
  "averageRating": { "value": null, "mock": true },
  "medianLeadsWeek": { "value": null, "mock": true }
}
```

E a regra de renderização é: **valor nulo não renderiza placeholder, esconde o bloco inteiro.**

```jsx
// certo
{stats.totalPros && <Stat value={stats.totalPros} label="vetted pros" />}

// errado, e é o que quase todo mundo faz
<Stat value={stats.totalPros ?? "10,000+"} label="vetted pros" />
```

Categoria sem contagem é honesta. Categoria com contagem falsa é infração. A ausência do número não quebra o layout: os blocos foram desenhados para funcionar com dois itens em vez de três.

---

## Para a apresentação

Nada disso impede você de mostrar o demo com todos os números. Mostre. É protótipo, é interno, é exatamente para isso que serve.

Duas precauções que custam nada:

1. **Marca d'água ou etiqueta.** Um rótulo discreto `Prototype · sample data` em algum canto. Protege você se um print vazar.
2. **Uma frase quando apresentar.** "Os números são de exemplo, o produto real só mostra dado verificado." Isso não enfraquece o demo, fortalece: mostra que você pensou no assunto antes de alguém perguntar.

---

## O que fazer quando os dados reais existirem

Substituir gradualmente, categoria por categoria, conforme o número real passa de zero. Não esperar tudo ficar pronto.

Uma sugestão que vale mais que o número inflado: **enquanto for pequeno, diga que é pequeno.** "12 pros vetted this week" com 12 pros reais converte melhor que "10,000+ pros" que ninguém acredita. O mercado americano de serviço local está saturado de plataforma prometendo escala e entregando lead frio. Ser o único que fala número pequeno e verdadeiro é posicionamento, não fraqueza.

É a mesma lógica da faixa "How paying works" que você já aprovou na Become a pro. A honestidade sobre o crédito é a melhor coisa daquela página. Aplicar o mesmo princípio aos números é coerência, e coerência é o que faz uma marca nova ser levada a sério.

---

## Aviso

Eu não sou advogado e isto não é parecer jurídico. É levantamento operacional baseado em texto público de regulação. Antes de qualquer coisa ir ao ar nos Estados Unidos, um advogado americano de publicidade e consumo precisa revisar a copy do site inteiro, não só estes itens. O custo dessa revisão é uma fração do custo de descobrir depois.
