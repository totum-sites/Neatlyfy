# TODO — antes de entregar ao cliente

Coisas que funcionam hoje mas estão apontando para contas/dados do Totum, não do
cliente. Cada uma precisa ser trocada antes do handoff.

- [ ] **Tawk.to property ID** — `Site/index.html`. Property atual
      (`6a94114679e6f6344bbeafda` / widget `1k1966vbi`) é temporária, do Rael.
      As conversas do chat caem na inbox dele. Criar a property do cliente
      (tawk.to > Admin > Overview > "Get Chat Code") e trocar os dois IDs.

- [ ] **E-mail de contato** — `Site/src/pages/Contact.jsx`, constante
      `CONTACT_EMAIL`. Hoje é `hello@neatlyfy.com`, um placeholder num domínio
      que não controlamos.

- [ ] **Número de WhatsApp** — `Site/src/pages/Contact.jsx`, constante
      `WHATSAPP_NUMBER_TODO` (`1XXXXXXXXXX`). O link `wa.me` não funciona até
      ser preenchido.

- [ ] **Google Maps embed** — `Site/src/pages/Contact.jsx`. Existe um bloco
      "Map coming soon" no lugar; o `<iframe>` real está comentado logo acima,
      com instruções.

- [ ] **URLs de redes sociais** — `Site/src/components/shared/SocialIcons.jsx`.
      Instagram, Facebook e LinkedIn apontam para `#`.

- [ ] **Domínio canônico** — `Site/src/lib/seo.js` (`SITE_URL`),
      `Site/public/robots.txt` e `Site/public/sitemap.xml`. Hoje apontam para
      `https://neatlyfy.grupototum.com`. Se o cliente for para domínio próprio,
      os três mudam juntos.
