# QA completo do site Neatlyfy, 31/12/2026

Site: https://neatlyfy.grupototum.com/
Repositório: totum-sites/Neatlyfy, branch main, commit 27578ac (merge do PR #27, 31/12/2026 20:59 BRT). Depois do teste, às 21:18 BRT, entrou o PR #28 (abf27bb), que só troca fotos de serviços e não foi retestado
Execução: 31/12/2026, entre 20:54 e 21:20 (horário de Brasília)
Agente: Builder Tester (QA do Grupo Totum)
Modo: só leitura. Nenhum código alterado, nenhum dado enviado a terceiros, chat nunca iniciado.

## 1. Resumo executivo

**Veredito: Aprovado com ressalvas.**

O fluxo principal funciona do início ao fim em desktop (1440x900) e em celular (390x844): home, /request em 5 passos, voltar, recarregar, confirmação, /client, e /pros, perfil e pedido. As 4 repetições da jornada principal (2 em desktop, 2 em celular) deram o mesmo resultado, sem erro de console e sem falha intermitente. Os formulários foram conferidos no código antes do envio: nenhum faz POST para backend nem manda e-mail. Os únicos POST observados foram os de telemetria do Cloudflare (/cdn-cgi/rum).

Não há achado crítico nem alto. Há 5 médios e 7 baixos.

Observação de ambiente: durante o teste, às 20:59 BRT, entrou em produção o PR #27, que troca os dados do protótipo de Miami para a Bay Area. A primeira passada pegou a versão anterior e uma troca de arquivos no meio do deploy (um JS antigo respondeu 404 por alguns segundos). Tudo foi repetido na versão nova, e o relatório vale para o commit 27578ac. Seguindo o roteiro, a localização citada pelo site não é tratada como achado.

### Contagem

| Severidade | Equivalência do roteiro | Quantidade |
|---|---|---|
| Crítica | alta (impede o uso) | 0 |
| Alta | alta (impede o uso) | 0 |
| Média | média (atrapalha) | 5 |
| Baixa | baixa (detalhe) | 7 |

## 2. Tabela de achados

| ID | Título | Severidade | Roteiro | Frente | Página |
|---|---|---|---|---|---|
| M-01 | www.neatlyfy.grupototum.com não abre por HTTPS nem por HTTP | Média | média | Cinza | www |
| M-02 | /become-a-pro aceita telefone com 3 dígitos | Média | média | Preta | /become-a-pro |
| M-03 | Faltam cabeçalhos de segurança (HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy) | Média | média | Cinza | todas |
| M-04 | Cloudflare Web Analytics carrega em toda página, e /privacy diz que não há analytics | Média | média | Cinza | todas, /privacy |
| M-05 | Promessas do rascunho legal ainda não estão no site (termos, caixas de aceite, e-mail de privacidade) | Média | média | Branca e cinza | /request, /become-a-pro, /terms, /privacy |
| B-01 | Qualquer ZIP de 5 dígitos é aceito, mesmo sem relação com a cidade escolhida | Baixa | baixa | Preta | /request passo 3 |
| B-02 | Recarregar a tela de confirmação volta ao passo 1 vazio | Baixa | baixa | Preta | /request |
| B-03 | Alvos de toque abaixo de 44 px | Baixa | baixa | Preta | várias, principalmente rodapé |
| B-04 | Não há link "pular para o conteúdo" | Baixa | baixa | Preta | todas com menu |
| B-05 | sitemap.xml com lastmod de 30/08/2026 e sem /privacy | Baixa | baixa | Cinza | /sitemap.xml |
| B-06 | Botões desativados em /become-a-pro e /contact não dizem o que falta | Baixa | baixa | Preta | /become-a-pro, /contact |
| B-07 | Conta do chat tawk.to é temporária e pertence ao Rael, não à empresa | Baixa | baixa | Branca | chat |

## 3. Caixa branca

### Fatos

- Stack: React 19.2, React Router 7.18, Vite 8.2, Tailwind 3.4, react-helmet-async, sonner, lucide-react. Site estático com pré-renderização de 40 páginas mais app.html (Site/scripts/prerender.js). Servido por nginx 1.27 em Docker (Site/Dockerfile, Site/nginx.conf), atrás do Cloudflare.
- Rotas (Site/src/App.jsx:108-160): /, /categories, /categories/cleaning, /categories/cleaning/:area, /categories/:slug, /pros, /pros/:id, /become-a-pro, /about, /contact, /privacy, /catalog/cleaning, /client, /request, /login, /pro, /pro/leads, /pro/orders, /pro/orders/new, /pro/orders/:id, /pro/premium e 404.
- npm ci: ok. npm audit: 0 vulnerabilidades. Lint (oxlint): sem avisos. Testes (node --test): 24 de 24 passaram. Build: ok, 40 páginas pré-renderizadas. Não existe script de typecheck (o projeto é JavaScript com jsconfig.json).
- Envio de formulários, conferido antes de qualquer envio no navegador:
  - /request: handleSubmit grava só em localStorage (Site/src/pages/RequestWizard.jsx:164-191). O comentário nas linhas 64-66 diz que nada vai pela rede.
  - /become-a-pro: handleSubmit só chama setSubmitted(true) (Site/src/pages/BecomeAPro.jsx:82-86).
  - /contact: idem (Site/src/pages/Contact.jsx:29-32).
  - Aviso de categoria futura: só estado local (Site/src/pages/CategorySoon.jsx:21-25).
  - Busca da home: só navega (Site/src/pages/Home.jsx:63-66).
  - Não há fetch, XMLHttpRequest, sendBeacon nem action de formulário no código do site.
- Armazenamento: o rascunho do pedido fica em sessionStorage "neatlyfy:requestDraft" (Site/src/lib/requestDraft.js:9). O pedido final fica em localStorage "neatlyfy:contact" e "neatlyfy:request". O painel do profissional usa dados de exemplo em localStorage com prefixo neatlyfy:.
- Chat: o script do tawk.to só é inserido depois de "Start chat" (Site/src/lib/tawk.js:36-38 e 76-83). O comentário nas linhas 3-6 diz que a conta é temporária e pertence ao Rael (B-07).
- Segredos: nenhum arquivo .env versionado. Busca por padrões de chave, token e chave privada no repositório e no bundle gerado: nenhum segredo encontrado. Nenhum .env foi aberto.
- Validação do telefone em /become-a-pro: a regra de envio só olha nome, categoria e cidade (Site/src/pages/BecomeAPro.jsx:79). O campo de telefone tem apenas o required do HTML (linhas 312-314), então "123" passa (M-02).
- ZIP: isZip aceita qualquer sequência de 5 dígitos (Site/src/data/areas.js:76), sem conferir se pertence à cidade (B-01).
- Confirmação: ela depende de location.state.submitted (Site/src/pages/RequestWizard.jsx:89 e 191), que se perde ao recarregar (B-02).

## 4. Caixa cinza

### Fatos

- Todas as rotas do código respondem em produção. /request, /login, /client e /pro/* respondem 200 com a casca app.html, como previsto em nginx.conf.
- 404 real: /nao-existe-xyz, /terms e /pros/nao-existe respondem HTTP 404 com a página "Page not found." Não é soft 404.
- Redirecionamento: http://neatlyfy.grupototum.com/ responde 307 para HTTPS.
- SSL do subdomínio principal: válido, Let's Encrypt, cobre *.grupototum.com, vence em 02/03/2027.
- www.neatlyfy.grupototum.com resolve (198.18.128.5), mas o HTTPS falha no handshake TLS ("unexpected eof") e o HTTP devolve resposta vazia. Repetido 3 vezes (M-01).
- Cabeçalhos da resposta da home: só cache-control, content-type e os do Cloudflare. Não há Strict-Transport-Security, Content-Security-Policy, X-Frame-Options, X-Content-Type-Options nem Referrer-Policy (M-03). O nginx.conf só define Cache-Control (linhas 20 e 24).
- robots.txt permite o rastreamento. Todas as páginas trazem meta robots noindex, o que é intencional enquanto for protótipo (comentário em Site/index.html). Por isso o SEO do Lighthouse fica em 69.
- sitemap.xml lista 7 URLs, com lastmod 2026-08-30, e não inclui /privacy (B-05).
- Canonical, description, OG e Twitter estão presentes nas páginas públicas pré-renderizadas. og-image.jpg responde 200.
- Persistência: o rascunho sobrevive a voltar um passo e a recarregar no meio do pedido, inclusive nome e telefone no passo 5. Depois do envio, o pedido aparece em /client como "Sample request" e continua lá após recarregar.
- Perfil para pedido: /request?pro=marcus-bell guarda proSlug no rascunho, e o passo 5 e a confirmação mostram "Asked for: Marcus".
- Rede: nas páginas normais não houve requisição com falha depois do deploy. Os hosts externos são só o próprio domínio e static.cloudflareinsights.com (M-04). O tawk.to não foi carregado em nenhum momento.

## 5. Caixa preta

Ferramentas: Playwright com Google Chrome 157 headless, protocolo do DevTools por baixo, axe-core e Lighthouse. Telas 1440x900 e 390x844.

### Roteiro, item por item

1. Home: o título "Find a pro, not a headache.", a busca com ZIP e o botão "Post a job" deixam claro o que é e o que fazer. A busca "window" com ZIP leva a /request com o texto e o ZIP no rascunho. Sem overflow horizontal nas duas telas.
2. /request completo: os 5 passos funcionam. Voltar do passo 5 para o 4 mantém nome e telefone. Recarregar no passo 5 mantém tudo. O botão final é "Finish demo" e a confirmação diz que nada foi enviado. O botão Voltar do navegador, na confirmação, volta ao passo 5. Recarregar a confirmação volta ao passo 1 (B-02).
3. Erros: passo 1 vazio mostra "Pick at least one service, or describe the job." Local vazio mostra "Enter the 5-digit ZIP code of the job." e "Select the city so we can match a local pro." Letras no ZIP são apagadas. Prazo vazio mostra "Choose when you need the job done." Contato vazio mostra "Enter your name." e "Enter a phone number with at least 10 digits.", com foco no nome. As mensagens dizem como corrigir.
4. /pros: filtro por serviço e por área funciona (Window Cleaning mostra só Marcus Bell). Ordenação por nota e por número de avaliações funciona. O perfil abre, "Request a quote" leva ao pedido com o profissional guardado. "Message" mostra "Messaging opens once you have an active request". Os filtros não ficam na URL, então recarregar limpa o filtro (detalhe, não registrado como achado).
5. /categories, /categories/cleaning e /categories/plumbing (categoria futura, com aviso por e-mail que não envia nada) funcionam. /categories/cleaning/oakland abre.
6. /become-a-pro: preenchido até o fim com os dados fictícios. E-mail inválido é barrado pelo navegador. Telefone "123" foi aceito (M-02).
7. /login: sem senha, como esperado no protótipo. "I'm a Customer" leva a /client e "I'm a Service Pro" leva a /pro. /client, /pro, /pro/leads e /pro/orders abrem sem login, o que é esperado num login de demonstração.
8. /about, /contact e /privacy abrem. O contato preenchido mostra "nothing was actually sent". Links do rodapé conferidos. Endereço inexistente mostra a 404 com status 404. /terms não existe (M-05).
9. Teclado: na home e no /request, o Tab percorre todos os controles em ordem, com foco visível em todos. Enter seleciona o serviço e avança. Esc fecha o aviso do chat e devolve o foco ao botão do chat. Esc fecha o menu Categories e devolve o foco. No menu do celular, o Tab passa pelos itens do menu e depois segue para a página, sem prender o foco, o que é aceitável para um menu que não é modal.

### Chat

O aviso "Before you chat" abriu com foco em "Start chat". Foi fechado com Esc e com "Not now". Nenhum script do tawk.to foi carregado. "Start chat" nunca foi clicado.

### Console, rede, peso e layout

- Console: nenhum erro nas páginas normais. Em /login aparecem só avisos de desempenho do WebGL do efeito visual, sem impacto visível.
- Overflow horizontal: nenhum, em 22 rotas nas duas telas.
- Peso: home com cerca de 300 KB. LCP entre 0,3 s e 2,4 s.
- Alvos de toque abaixo de 44 px (B-03): links do rodapé com 36 px de altura, chips "House cleaning", "Windows" e "Floors" com 36 px, links de trilha ("Home", "Categories") com 21 a 24 px, "See what's next" com 21 px, "Sign out" e "Learn more" com 21 px, links "View" em /pro/orders com 18 px no desktop. Todos acima do mínimo de 24 px da WCAG 2.2, exceto os links "View" de 18 px no desktop.

### Loop

A jornada principal (home, /request até o fim, voltar, recarregar, /pros, perfil, pedido) foi repetida 2 vezes em desktop e 2 em celular depois da passada completa. Resultado idêntico nas 4: sem erro de console, sem requisição com falha, rascunho mantido, confirmação exibida, profissional preferido mantido. Log em logs/loop.txt no ambiente de teste.

## 6. Lighthouse

| Página | Modo | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 69 | 1,7 s | 0 | 0 ms |
| / | desktop | 99 | 100 | 100 | 69 | 0,4 s | 0,072 | 0 ms |
| /request | mobile | 98 | 100 | 100 | 69 | 2,4 s | 0 | 10 ms |
| /request | desktop | 100 | 100 | 100 | 69 | 0,7 s | 0 | 0 ms |
| /pros | mobile | 100 | 100 | 100 | 69 | 1,1 s | 0 | 0 ms |
| /pros | desktop | 100 | 100 | 100 | 69 | 0,3 s | 0 | 0 ms |
| /pros/sofia-reyes | mobile | 100 | 100 | 100 | 69 | 1,7 s | 0 | 0 ms |
| /pros/sofia-reyes | desktop | 100 | 100 | 100 | 69 | 0,4 s | 0 | 0 ms |
| /categories/cleaning | mobile | 100 | 100 | 100 | 69 | 1,8 s | 0 | 0 ms |
| /categories/cleaning | desktop | 100 | 100 | 100 | 69 | 0,5 s | 0 | 0 ms |
| /become-a-pro | mobile | 100 | 100 | 100 | 69 | 1,7 s | 0 | 0 ms |
| /become-a-pro | desktop | 100 | 100 | 100 | 69 | 0,5 s | 0 | 0 ms |
| /privacy | mobile | 100 | 100 | 100 | 69 | 0,9 s | 0 | 0 ms |
| /privacy | desktop | 100 | 100 | 100 | 69 | 0,3 s | 0 | 0 ms |
| /contact | mobile | 100 | 100 | 100 | 69 | 0,9 s | 0 | 0 ms |
| /contact | desktop | 100 | 100 | 100 | 69 | 0,3 s | 0 | 0 ms |

INP não é medido em laboratório. O TBT, que serve de aproximação, ficou entre 0 e 10 ms. O SEO 69 vem do noindex intencional do protótipo. Os avisos restantes são pequenos: CSS que bloqueia a renderização (economia estimada de 50 a 170 ms), imagens de perfil um pouco maiores que o necessário e cache curto do beacon do Cloudflare.

## 7. axe-core

axe-core rodado nas 22 rotas, em 1440x900 e em 390x844, com as regras WCAG 2.0, 2.1 e 2.2 A e AA e boas práticas. **0 violações em todas as rotas e telas.** O Lighthouse também deu 100 em acessibilidade nas 8 páginas medidas.

## 8. Achados detalhados

### M-01. www.neatlyfy.grupototum.com não abre
- Severidade: média (roteiro: média, atrapalha).
- Página e tela: https://www.neatlyfy.grupototum.com/, qualquer tela.
- Passos: abrir o endereço com www, em HTTPS e em HTTP.
- Aconteceu: o HTTPS falha no handshake TLS e o HTTP devolve resposta vazia. Esperado: redirecionar para https://neatlyfy.grupototum.com/.
- Evidência: curl "TLS connect error: unexpected eof while reading", repetido. O DNS resolve para 198.18.128.5.
- Sugestão: criar o registro e o certificado para www no proxy ou no Cloudflare, com redirecionamento 301 para o domínio sem www. Se o www não for usado, remover o DNS.

### M-02. /become-a-pro aceita telefone com 3 dígitos
- Severidade: média (roteiro: média).
- Página e tela: /become-a-pro, 1440 e 390.
- Passos: preencher nome "Test Agent", escolher a cidade, telefone "123", clicar em "Submit application".
- Aconteceu: a candidatura foi aceita e apareceu "Thanks for trying it, Test." Esperado: a mesma regra do /request, pelo menos 10 dígitos, com mensagem explicando.
- Evidência: /workspace/qa-neatlyfy/opt/07-become-a-pro-telefone-curto.png
- Sugestão: em Site/src/pages/BecomeAPro.jsx:79, incluir a contagem de dígitos do telefone usando digitsOnly de Site/src/lib/requestValidators.js:6, e mostrar a mensagem ao lado do campo (linhas 308-320).

### M-03. Faltam cabeçalhos de segurança
- Severidade: média (roteiro: média).
- Página: todas.
- Aconteceu: a resposta não traz HSTS, CSP, X-Frame-Options ou frame-ancestors, X-Content-Type-Options nem Referrer-Policy. Esperado: pelo menos HSTS e nosniff, e CSP quando houver formulários reais.
- Evidência: logs de cabeçalho, resposta da home.
- Sugestão: adicionar os cabeçalhos em Site/nginx.conf, dentro do bloco server, lembrando que add_header em location filho substitui os do bloco pai (linhas 20 e 24). A CSP precisa liberar o tawk.to e o beacon do Cloudflare.

### M-04. Analytics do Cloudflare ativo, e /privacy diz que não há
- Severidade: média (roteiro: média). Consultivo.
- Página: todas, e /privacy.
- Aconteceu: toda página carrega static.cloudflareinsights.com/beacon.min.js e envia POST para /cdn-cgi/rum. O código do site não inclui esse script, então ele é injetado pelo Cloudflare. /privacy diz "We don't use advertising pixels or analytics tools" (Site/src/pages/Privacy.jsx:30).
- Esperado: ou desligar o Web Analytics no Cloudflare, ou dizer em /privacy que há uma medição de visitas sem cookies feita pelo Cloudflare.
- Evidência: lista de rede das páginas (logs/pages2.txt e logs/loop.txt).
- Sugestão: decidir com o Rael. Não é pixel de anúncio, mas é ferramenta de analytics.

### M-05. Promessas do rascunho legal ainda não estão no site
- Severidade: média (roteiro: média). Consultivo, sem opinião jurídica. Esperado para um protótipo, mas precisa estar pronto antes de receber pedidos reais.
- Páginas: /request passo 5, /become-a-pro, /categories/plumbing, /terms, /privacy.
- Fatos:
  - /terms responde 404. O rascunho de Termos prevê publicação em /terms.
  - O passo 5 do /request não tem as duas caixas de aceite (Termos e Privacidade, obrigatória; SMS e WhatsApp, opcional). Há 0 checkboxes nesse passo.
  - /become-a-pro não tem a caixa obrigatória de aceite.
  - O aviso de categoria futura não tem a linha "You can unsubscribe at any time".
  - /privacy não traz e-mail de privacidade, prazos de guarda, nem canal para pedir acesso, correção ou exclusão além de "clear the data" e "ask in the chat". Em /contact, CONTACT_EMAIL é null (Site/src/pages/Contact.jsx:14).
  - O aviso do chat existe, com "Start chat" e "Not now", e cita tawk.to, cookies e o link de privacidade. O texto não diz "By choosing Start chat, you agree to this", como no rascunho.
- O que está de acordo: nenhum pixel de anúncio foi encontrado. O chat só carrega depois do aceite. Os formulários não enviam nada, e /privacy diz isso.
- Sugestão: antes de abrir pedidos reais, publicar /terms e a política completa, incluir as caixas de aceite, criar e divulgar o e-mail de privacidade e registrar versão, data e caixas marcadas de cada aceite.

### B-01. ZIP não é conferido com a cidade
- Severidade: baixa.
- Página: /request passo 3, 1440 e 390.
- Passos: digitar o ZIP 33131 (dado fictício do roteiro) e escolher uma cidade da lista.
- Aconteceu: o pedido seguiu e a confirmação mostrou a cidade escolhida com o ZIP 33131. Esperado: avisar quando o ZIP não pertence à cidade.
- Sugestão: em Site/src/lib/requestValidators.js:13, comparar com areaByZip (Site/src/data/areas.js) e mostrar um aviso, sem bloquear, porque a lista de ZIPs não é oficial (comentário em areas.js:2).

### B-02. Recarregar a confirmação volta ao passo 1
- Severidade: baixa.
- Página: /request depois de "Finish demo", 1440 e 390.
- Aconteceu: a página volta ao passo 1 vazio. O pedido continua salvo e aparece em /client. Esperado: manter a confirmação ou levar a /client.
- Evidência: /workspace/qa-neatlyfy/opt/06-request-confirmacao-reload.png
- Sugestão: em Site/src/pages/RequestWizard.jsx:89, guardar a confirmação em sessionStorage ou usar um parâmetro na URL.

### B-03. Alvos de toque abaixo de 44 px
- Severidade: baixa.
- Páginas: rodapé de todas, home, /request, /client, /catalog/cleaning, /pro/orders.
- Evidência: medidas listadas na seção 5.
- Sugestão: aumentar a área clicável com padding ou min-height de 44 px nos links do rodapé e nos chips, em telas pequenas.

### B-04. Sem link "pular para o conteúdo"
- Severidade: baixa.
- Aconteceu: quem usa teclado passa pelo aviso de protótipo, chat e menu em toda página. Não há link de salto.
- Sugestão: adicionar um link "Skip to content" no início de Site/src/components/shared/Layout.jsx.

### B-05. sitemap.xml desatualizado
- Severidade: baixa.
- Aconteceu: lastmod 2026-08-30 em todas as URLs, e /privacy não está listada. Impacto baixo enquanto o site é noindex.
- Sugestão: atualizar Site/public/sitemap.xml antes de liberar a indexação.

### B-06. Botão desativado sem explicar o que falta
- Severidade: baixa.
- Páginas: /become-a-pro e /contact.
- Aconteceu: "Submit application" e "Send message" ficam desativados enquanto faltam campos, sem dizer quais. O /request faz diferente: o botão fica ativo e mostra o erro.
- Sugestão: seguir o padrão do /request, ou mostrar quais campos faltam.

### B-07. Conta do chat temporária
- Severidade: baixa. Consultivo.
- Fato: Site/src/lib/tawk.js:3-6 diz que a conta do tawk.to pertence ao Rael e deve ser trocada antes da entrega. O rascunho legal diz que a conta do chat deve pertencer à empresa nomeada na política.
- Sugestão: trocar os IDs pela conta da empresa antes de receber conversas reais.

## 9. Conferência com o rascunho legal (consultiva)

| Promessa do rascunho | Situação no site |
|---|---|
| Sem pixel de anúncio | Cumpre. Nenhum pixel encontrado. |
| Sem analytics | Não cumpre ao pé da letra: Cloudflare Web Analytics injetado (M-04). |
| Chat só depois do aceite, com "Start chat" e "Not now" | Cumpre. |
| Duas caixas de aceite no pedido | Não existe ainda (M-05). |
| Caixa de aceite na candidatura de profissional | Não existe ainda (M-05). |
| Termos publicados em /terms | /terms responde 404 (M-05). |
| E-mail de privacidade | Não aparece (M-05). |
| Opt-out de SMS e canal de exclusão | Não se aplica enquanto nada é enviado. Não há canal por e-mail. |
| Conta do chat da empresa | Conta temporária do Rael (B-07). |
| Respostas guardadas só no navegador | Cumpre. |

## 10. Fatos e opiniões

Fatos: tudo que está nas seções 3 a 9 com evidência, arquivo e linha, status HTTP ou medida.

Opiniões: a classificação de severidade. M-01 e M-03 não impedem o uso pelo domínio principal, mas afetam confiança e segurança. M-05 é esperado num protótipo e só vira bloqueio antes de receber pedidos reais.

## 11. Os 5 pontos que mais atrapalhariam alguém a pedir uma faxina

1. Quem digitar www.neatlyfy.grupototum.com não chega ao site (M-01).
2. Recarregar a confirmação volta ao passo 1, e a pessoa pode achar que perdeu o pedido (B-02).
3. Um ZIP que não bate com a cidade passa sem aviso, e o profissional pode receber um local errado quando o envio for real (B-01).
4. Alvos pequenos no rodapé e nos chips dificultam o toque no celular (B-03).
5. Quando o site passar a receber pedidos reais, faltam termos, aceite e canal de privacidade, o que pode travar o envio ou gerar desconfiança (M-05).

Nenhum desses impede hoje completar o pedido pelo domínio principal.

## 12. O que não foi possível testar

- O chat de verdade: por regra, "Start chat" não foi clicado e nenhuma mensagem foi enviada.
- Entrega de pedidos, candidaturas e mensagens: o protótipo não envia nada, então não há entrega para confirmar.
- Login com senha e contas reais: o login é de demonstração.
- Navegadores além do Chrome (Safari, Firefox) e aparelhos reais.
- INP real de usuários, que exige dados de campo.
- Painel do Cloudflare: não foi conferido se o Web Analytics está ligado lá, só o efeito no site.
- Ações de escrita do painel do profissional (criar, editar ou apagar ordem) não foram executadas, para não gravar dados nem no navegador de teste além do necessário.

## 13. Evidências

Prints principais, guardados só no ambiente de teste em /workspace/qa-neatlyfy/opt/ (não enviados ao repositório, porque o acesso de escrita disponível só grava arquivos de texto):

- 01-home-desktop.png, 02-home-mobile.png
- 03-request-erros-contato.png
- 05-request-confirmacao.png, 06-request-confirmacao-reload.png
- 07-become-a-pro-telefone-curto.png
- 08-client-apos-pedido.png
- 09-chat-aviso-not-now.png
- 10-menu-mobile.png
- 11-perfil-para-pedido.png
- 12-404.png
- 13-pros-filtros.png
