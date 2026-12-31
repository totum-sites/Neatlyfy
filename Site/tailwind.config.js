/** Gerado de spec/design-tokens.json v3.0.0 (mockups de 2026-12). Nao ha gerador no repo: ao mudar um token, mude os dois arquivos. */

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10241e',
        // Painel verde escuro: faixa de convite, metrica de receita, aba ativa.
        forest: '#103b32',

        // Nome `brand` e nao `green` de proposito: `green` colidiria com a paleta
        // padrao do Tailwind. Regra dura: 400 e fundo ou grafico, nunca texto em
        // fundo claro (1.6:1). Icone comeca no 600, texto verde comeca no 700.
        brand: {
          50: '#dcf7eb',
          100: '#cdf8e7',
          200: '#89f7cb',
          400: '#49e6ae',
          600: '#00996c',
          700: '#007653',
          900: '#0b4a39',
        },

        neutral: {
          0: '#ffffff',
          25: '#f6f8f7',
          50: '#f1f5f3',
          100: '#e8eeeb',
          200: '#dfe7e3',
          300: '#c3cfc9',
          400: '#82928b',
          500: '#596a64',
          600: '#4d625a',
          700: '#344b40',
          800: '#255244',
          900: '#10241e',
          950: '#0b1a15',
        },

        hairline: '#dfe7e3',
        'hairline-strong': '#c9d5cf',
        'hairline-inverse': 'rgba(255,255,255,0.3)',
        // Texto secundario sobre superficie escura: 8.58:1 no ink, 6.55:1 no forest.
        'muted-inverse': '#a9c2b8',

        star: '#8f5c0a',
        success: '#007653',
        warning: '#865309',
        danger: '#b3322f',
        info: '#2959a2',

        // Etiquetas do painel, sempre em par fundo/texto.
        status: {
          new: '#dcfaed',
          'new-fg': '#007351',
          contacted: '#fff0d2',
          'contacted-fg': '#865309',
          won: '#e4eeff',
          'won-fg': '#2959a2',
          lost: '#eff1f2',
          'lost-fg': '#53605a',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'DM Sans Fallback', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // O tracking negativo cresce com o tamanho. Positivo so em caixa-alta.
        display: ['clamp(2.25rem, 1.5rem + 3.2vw, 4.1875rem)', { lineHeight: '1.03', letterSpacing: '-0.055em', fontWeight: '700' }],
        h2: ['clamp(1.875rem, 1.6rem + 1.1vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.045em', fontWeight: '700' }],
        h3: ['clamp(1.25rem, 1.15rem + 0.4vw, 1.4375rem)', { lineHeight: '1.2', letterSpacing: '-0.032em', fontWeight: '700' }],
        h4: ['1.1875rem', { lineHeight: '1.3', letterSpacing: '-0.03em', fontWeight: '700' }],
        bodyLarge: ['1.125rem', { lineHeight: '1.5' }],
        body: ['1rem', { lineHeight: '1.5' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        caption: ['0.8125rem', { lineHeight: '1.5', letterSpacing: '-0.005em', fontWeight: '500' }],
        eyebrow: ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.115em', fontWeight: '700' }],
      },
      spacing: {
        'section-sm': 'clamp(32px, 4vw, 48px)',
        'section-md': 'clamp(46px, 6vw, 84px)',
        'section-lg': 'clamp(64px, 9vw, 128px)',
        gutter: 'clamp(20px, calc(9vw - 30px), 100px)',
        navbar: '84px',
        'navbar-mobile': '70px',
        avatarSm: '40px',
        avatarMd: '72px',
        avatarLg: '120px',
        tap: '46px',
      },
      maxWidth: {
        container: '1440px',
        prose68: '68ch',
      },
      borderRadius: {
        sm: '7px',
        md: '12px',
        lg: '17px',
        xl: '24px',
        full: '9999px',
      },
      borderWidth: {
        emphasis: '1.5px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(8,44,27,0.05)',
        sm: '0 2px 4px 0 rgba(8,44,27,0.03)',
        md: '0 6px 22px 0 rgba(15,28,29,0.10)',
        lg: '0 22px 55px 0 rgba(0,26,20,0.17)',
      },
      backgroundImage: {
        // Texto branco sobre foto exige scrim medido, nao sorte no pixel da foto.
        scrim: 'linear-gradient(180deg, rgba(8,38,29,0) 0%, rgba(8,38,29,0.74) 55%, rgba(8,38,29,0.8) 100%)',
        'scrim-side': 'linear-gradient(90deg, rgba(8,38,29,0.88) 0%, rgba(8,38,29,0.6) 45%, rgba(8,38,29,0) 100%)',
        'scrim-tile': 'linear-gradient(180deg, rgba(8,38,29,0) 35%, rgba(8,38,29,0.78) 100%)',
        // Hero da home: escurece a esquerda no desktop e a base no celular.
        'scrim-hero': 'linear-gradient(90deg, rgba(7,25,18,0.86) 0%, rgba(4,25,17,0.62) 40%, rgba(4,25,17,0) 68%)',
        'scrim-hero-mobile': 'linear-gradient(0deg, #09231b 34%, rgba(9,35,27,0.78) 48%, rgba(9,35,27,0.45) 66%, rgba(9,35,27,0) 82%)',
      },
      transitionDuration: {
        instant: '100ms',
        fast: '180ms',
        base: '280ms',
        slow: '420ms',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      zIndex: {
        sticky: '100',
        dropdown: '200',
        mobileBar: '300',
        modal: '400',
      },
      screens: {
        sm: '640px',
        md: '900px',
        lg: '1200px',
        xl: '1440px',
      },
    },
  },
  plugins: [],
}
