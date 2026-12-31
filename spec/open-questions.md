# Neatlyfy · Questões em Aberto

**Passo 3** · v1.0 · 2026-08-01

Ordenadas por quanto travam o próximo passo. As três primeiras impedem sair do Passo 5 (Assets). O resto pode andar em paralelo.

---

## 🔴 Travam a implementação

### Q1 · O SVG do logo é inutilizável

O `Logo Neatlyfy.svg` é um autotrace: 27 paths, bordas serrilhadas, fios de branco entre as formas, dois teals empilhados (`#20aca0` e `#33a3a0`), check em `#f7fcfc` em vez de branco. E ele desenha uma marca **diferente** do `Logo teste 3` que foi escolhido e do qual eu medi os tokens.

Sem SVG limpo não há favicon, não há app icon, não há logo em navbar retina, não há versão inverse.

```
1. Eu redesenho              reconstruo do zero em SVG limpo, 4 paths, geometria exata
                             do Logo teste 3, ink #161D21 + teal #05A595, com as variantes
                             full / mark-only / inverse e o favicon
2. Designer humano           você manda pra alguém redesenhar com a spec que já existe
3. Segue com PNG             funciona no demo clicável, quebra em produção
```

### Q2 · De onde vêm as fotos no produto real

Todas as 6 telas dependem de fotografia documental. No MVP você não tem um pro cadastrado, então não tem foto de pro, nem de portfólio, nem de trabalho concluído. Isso não é detalhe: a fotografia **é** a linguagem visual que a gente acabou de aprovar.

```
1. Banco licenciado          rápido e legal, mas foto de banco tem cara de banco e mata
                             o "documental honesto" que é justamente o diferencial
2. Sessão própria em Miami   caro e demorado, e é o que constrói ativo de marca de verdade
3. Ilustração até ter pro    muda a linguagem inteira, mas é honesto: ninguém finge
4. Híbrido                   banco licenciado nas telas de marketing, foto real obrigatória
                             no perfil (o pro sobe a dele no onboarding)
```

Minha recomendação é a 4. Ela resolve hoje e melhora sozinha conforme a base cresce.

### Q3 · O botão "Get quotes from all 9" é a alavanca de receita e a bomba-relógio

> **Decidido por Israel em 31/12/2026:** o MVP começa como **concierge**. O cliente descreve o serviço, a equipe escolhe um profissional e manda um orçamento. O teto de 5 orçamentos saiu do site. Ainda em aberto: o que o profissional paga nesse modelo. Hoje o site diz pay-per-lead.

Um clique dispara 9 leads pagos simultâneos. Do lado da plataforma é o momento de maior faturamento por interação. Do lado do pro é receber contato de alguém que disparou pra todo mundo e provavelmente não vai responder.

É exatamente o mecanismo que gera a reclamação número um contra o Thumbtack. Copiar sem trava é copiar o defeito junto.

```
1. Sem teto                  máximo de receita por request, máximo de churn de pro
2. Teto de 5                 o cliente escolhe até 5. Menos receita por request, lead
                             muito mais quente, pro fica
3. Cobrança escalonada       os 3 primeiros no preço cheio, do 4º em diante com desconto
                             progressivo, porque a probabilidade de fechar cai
4. Só o pro aceita           o pro vê o resumo do job de graça e decide gastar crédito
                             pra responder. Menor receita bruta, maior LTV do pro
```

Isto não é decisão de design, é decisão de modelo de negócio, e ela precisa ser tomada antes do schema, porque muda a tabela de `leads`.

---

## 🟡 Decidir antes do código, não travam agora

### Q4 · O slogan

`FIND. TRUST. HIRE.` é a tradução direta de `ENCONTRE. CONFIE. CONTRATE.` Funciona, mas "trust" é o elo fraco: não é uma ação que o usuário executa, é um sentimento que ele deveria ter. Os outros dois são verbos de fato.

```
1. FIND. TRUST. HIRE.        mantém o paralelo exato com o português
2. FIND. COMPARE. HIRE.      três ações reais, descreve o funil literalmente
3. POST. COMPARE. HIRE.      idem, e "post" já é o verbo da navbar ("Post a job")
```

### Q5 · Prova social falsa

Estão hardcoded nos mockups: `4.8 average rating`, `184 pros`, `9 leads a week`, `198 jobs done`, `127 reviews`, e três depoimentos inventados no PRD v1.0.

Em mockup interno, zero problema. No ar, é infração da FTC (16 CFR Part 465, regra de 2024 sobre review e depoimento falso, com penalidade civil por ocorrência).

A decisão não é "tirar ou deixar", é **onde fica o interruptor**: o componente esconde o bloco quando o dado real é zero, ou renderiza um placeholder? Minha posição é esconder. Categoria sem contagem é honesta. Categoria com número falso é processo.

### Q6 · As seções que ninguém desenhou

Existem no PRD v1.0 e não têm mockup: How it works, Featured pros e Categories preview na Home; o resto inteiro da Become a pro (benefícios, depoimentos, formulário, FAQ); e o **Footer**, que não existe em nenhuma das 6.

```
1. Gerar mais mockups        3 a 5 imagens novas com os mesmos prompts
2. Especificar direto        eu escrevo a estrutura sem imagem, herdando o sistema
3. Cortar do MVP             menos página, mais foco, menos SEO
```

### Q7 · O espanhol é real ou é enfeite?

O toggle EN|ES está em todas as telas. Se for tradução de verdade, o texto cresce cerca de 20% e os dois botões mais apertados são `Get quotes from all 9` e `Create your profile`. Também muda o atributo `lang` do HTML, sem o qual o leitor de tela lê espanhol com fonema inglês.

Se for enfeite de mockup, é melhor tirar agora do que descobrir na semana do lançamento.

---

## 🟢 Fora do escopo atual, mas o relógio corre

### Q8 · O motor de receita não tem tela nenhuma

As 6 telas aprovadas são funil de demanda mais uma landing de captação de pro. Nenhuma delas cobra de ninguém. Faltam: inbox de leads do pro, compra e saldo de crédito, budget semanal, targeting por categoria e raio, e o composer de orçamento.

Para o demo clicável isso está correto. Para o MVP do negócio, o produto que cobra ainda não foi desenhado.

### Q9 · SEO não existe na arquitetura

Num marketplace de serviço local, as páginas `/[categoria]/[cidade]` e os cost guides são o motor orgânico inteiro. O Thumbtack tem 1.100 categorias justamente por isso. As 6 telas não têm nenhuma dessas rotas.

Não trava o MVP. Trava o crescimento sem pagar mídia, o que num modelo pay-per-lead é o que decide se a conta fecha.

### Q10 · Verificação de pro custa dinheiro por cadastro

O sistema promete `Background checked` e `License verified · FL` em quase toda tela. Background check nos EUA (Checkr e similares) custa por consulta, e verificação de licença estadual da Flórida é outro processo.

A pergunta: quem paga essa conta no dia zero, e o pro é publicado antes ou depois de passar? A resposta muda o onboarding inteiro e o custo de aquisição de oferta.

---

## Fechamento

Sempre existe algo que a imagem não responde. Se estas dez estiverem resolvidas, a spec vira código sem adivinhação. Se não estiverem, alguém vai adivinhar por você durante a implementação, e vai adivinhar errado.
