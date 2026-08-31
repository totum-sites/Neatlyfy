/** Gerado de spec/design-tokens.json v2.0.0 (sistema Mintlify-inspired). Nao editar a mao: editar o token e regerar. */

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0d0d0d',

        // Escala verde da marca. Nome `brand` e nao `green` de proposito: `green`
        // colidiria com a paleta padrao do Tailwind e `brand-500` cairia num
        // verde que nao e nosso. Regra dura da escala: 400 e o verde assinatura
        // e mede 1.70:1 sobre branco — GRAFICO APENAS. Texto verde comeca no 700.
        brand: {
          50: '#d4fae8',
          100: '#a8f2cd',
          200: '#6feec0',
          400: '#18E299',
          600: '#0fa76e',
          700: '#0a7a50',
          900: '#075c3c',
        },

        neutral: {
          0: '#ffffff',
          25: '#fafafa',
          50: '#f5f5f5',
          100: '#ededed',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#888888',
          500: '#666666',
          600: '#525252',
          700: '#333333',
          800: '#1f1f1f',
          900: '#0d0d0d',
          950: '#0a0a0a',
        },

        // Bordas sao alpha, nao cinza opaco: e assim que o sistema mantem a
        // separacao visivel sobre qualquer superficie sem ganhar peso.
        hairline: 'rgba(0,0,0,0.05)',
        'hairline-strong': 'rgba(0,0,0,0.08)',
        'hairline-inverse': 'rgba(255,255,255,0.08)',
        // Texto secundario sobre superficie escura. A escala neutra nao
        // atende os dois lados: neutral-500 da 5.74:1 sobre branco e so
        // 3.38:1 sobre o ink. Valor do dark mode do sistema de origem, 7.33:1.
        'muted-inverse': '#a0a0a0',

        star: '#8f5c0a',
        success: '#0a7a50',
        warning: '#8f5c0a',
        danger: '#b3322f',
        info: '#3772cf',
      },
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        // O tracking negativo cresce com o tamanho: -0.02em em display, normal
        // em corpo. Positivo so em caixa-alta (eyebrow).
        display: ['clamp(2.5rem, 1.4rem + 4.4vw, 4rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '600' }],
        h2: ['clamp(1.75rem, 1.05rem + 2.6vw, 2.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
        h3: ['clamp(1.25rem, 1.05rem + 0.8vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '500' }],
        h4: ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        bodyLarge: ['1.125rem', { lineHeight: '1.5' }],
        body: ['1rem', { lineHeight: '1.5' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        caption: ['0.8125rem', { lineHeight: '1.5', letterSpacing: '-0.02em', fontWeight: '500' }],
        // Unico caixa-alta do sistema. Exige `font-mono` junto: um token de
        // fontSize do Tailwind nao carrega familia.
        eyebrow: ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.05em', fontWeight: '600' }],
      },
      spacing: {
        'section-sm': 'clamp(48px, 6vw, 64px)',
        'section-md': 'clamp(48px, 7vw, 96px)',
        'section-lg': 'clamp(64px, 9vw, 128px)',
        gutter: 'clamp(24px, 4vw, 32px)',
        navbar: '72px',
        'navbar-mobile': '60px',
        avatarSm: '40px',
        avatarMd: '72px',
        avatarLg: '120px',
        tap: '44px',
      },
      maxWidth: {
        container: '1200px',
        containerWide: '1440px',
        prose68: '68ch',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      borderWidth: {
        emphasis: '1.5px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(0,0,0,0.06)',
        sm: '0 2px 4px 0 rgba(0,0,0,0.03)',
        md: '0 4px 12px -2px rgba(0,0,0,0.06)',
        lg: '0 16px 48px -12px rgba(0,0,0,0.12)',
      },
      backgroundImage: {
        // Texto branco sobre foto exige scrim medido, nao sorte no pixel da foto.
        scrim: 'linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.70) 55%, rgba(13,13,13,0.70) 100%)',
        'scrim-side': 'linear-gradient(90deg, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.55) 45%, rgba(13,13,13,0) 100%)',
        'scrim-tile': 'linear-gradient(180deg, rgba(13,13,13,0) 35%, rgba(13,13,13,0.72) 100%)',
        // Lavagem atmosferica verde-para-branco do hero. Decorativa: fica atras
        // do conteudo e nunca carrega informacao.
        'hero-glow':
          'radial-gradient(60% 70% at 50% 0%, rgba(24,226,153,0.16) 0%, rgba(24,226,153,0.05) 45%, rgba(255,255,255,0) 75%)',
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
