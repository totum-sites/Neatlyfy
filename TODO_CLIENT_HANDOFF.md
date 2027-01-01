# TODO — antes de entregar ao cliente

Coisas que funcionam hoje mas estão apontando para contas/dados do Totum, não do
cliente. Cada uma precisa ser trocada antes do handoff.

- [ ] **Tawk.to property ID**: `Site/src/lib/tawk.js`, constante `EMBED_URL`. Property atual
      (`6a94114679e6f6344bbeafda` / widget `1k1966vbi`) é temporária, do Rael.
      As conversas do chat caem na inbox dele. Criar a property do cliente
      (tawk.to > Admin > Overview > "Get Chat Code") e trocar os dois IDs.

- [ ] **E-mail de contato** — `Site/src/pages/Contact.jsx`, constante
      `CONTACT_EMAIL`. Hoje é `null` e o link fica escondido. Preencher com a
      caixa real faz ele aparecer.

- [ ] **Número de WhatsApp** — `Site/src/pages/Contact.jsx`, constante
      `WHATSAPP_NUMBER`. Hoje é `null` e o link fica escondido. Preencher só
      com dígitos, começando pelo código do país.

- [ ] **Google Maps embed** — `Site/src/pages/Contact.jsx`. Existe um bloco
      "Map coming soon" no lugar; o `<iframe>` real está comentado logo acima,
      com instruções.

- [ ] **URLs de redes sociais**: `Site/src/components/shared/Footer.jsx`, constante
      `SOCIAL_LINKS`. Hoje os três `href` são `null` e os ícones ficam escondidos.

- [ ] **Domínio canônico** — `Site/src/lib/seo.js` (`SITE_URL`),
      `Site/public/robots.txt` e `Site/public/sitemap.xml`. Hoje apontam para
      `https://neatlyfy.grupototum.com`. Se o cliente for para domínio próprio,
      os três mudam juntos.

- [ ] **Termos e privacidade**: `Site/src/pages/Terms.jsx` e `Site/src/pages/Privacy.jsx`. Hoje
      descrevem só o protótipo e dizem que a Totum é a responsável. Trocar pelos textos completos,
      revisados por advogado, antes de o site receber pedidos reais. Faltam no rascunho: razão
      social, endereço, telefone, e-mail de privacidade e prazos de guarda. Atualizar também se
      entrar formulário, pixel ou ferramenta nova.

- [ ] **Registro do aceite**: as caixas de `/request` e `/become-a-pro` já existem, e o pedido guarda
      no navegador as caixas marcadas, a data e a versão do texto (`Site/src/lib/consent.js`). Quando
      houver backend, gravar isso no servidor para os dois formulários. Mudou o texto, muda a versão.

- [ ] **CSP completa**: `Site/nginx.conf`. Hoje a política não limita scripts. Antes de ter formulário
      real, incluir `script-src` e `connect-src` liberando `static.cloudflareinsights.com` e os
      domínios do tawk.to, e testar com o chat aberto.
