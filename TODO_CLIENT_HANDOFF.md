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

- [ ] **Página de privacidade**: `Site/src/pages/Privacy.jsx`. Hoje descreve só o protótipo e diz
      que a Totum é a responsável. Trocar pela política completa, revisada por advogado, antes de o
      site receber pedidos reais. Atualizar também se entrar formulário, pixel ou ferramenta nova.
