/** Gerado de spec/design-tokens.json v1.0.0. Nao editar a mao: editar o token e regerar. */

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171E22',
        teal: {
          50: '#E8F6F5',
          100: '#C5EBE8',
          200: '#88DCD4',
          400: '#08A696',
          600: '#068175',
          700: '#057267',
          900: '#034942',
        },
        neutral: {
          0: '#FFFFFF',
          25: '#FAFAF8',
          50: '#F1F4F3',
          100: '#E8ECEB',
          200: '#E2E7E6',
          300: '#C7D0CF',
          400: '#9FACAC',
          500: '#78878A',
          600: '#5C6B6E',
          700: '#4A5A5D',
          800: '#2C3A3D',
          900: '#171E22',
          950: '#10171C',
        },
        star: '#B45309',
        success: '#0F7A4F',
        warning: '#A65B00',
        danger: '#B3261E',
      },
      fontFamily: {
        sans: ['Montserrat', '-apple-system', 'Segoe UI', 'Helvetica Neue', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(2.25rem, 1.2rem + 4.2vw, 3.625rem)', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '700' }],
        h2: ['clamp(1.75rem, 1.1rem + 2.4vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        h3: ['clamp(1.25rem, 1rem + 1vw, 1.625rem)', { lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: '600' }],
        h4: ['1.125rem', { lineHeight: '1.35', letterSpacing: '-0.01em', fontWeight: '600' }],
        bodyLarge: ['1.125rem', { lineHeight: '1.55' }],
        body: ['1rem', { lineHeight: '1.6' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        caption: ['0.8125rem', { lineHeight: '1.45', fontWeight: '500' }],
        eyebrow: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.14em', fontWeight: '600' }],
      },
      spacing: {
        'section-sm': 'clamp(48px, 6vw, 64px)',
        'section-md': 'clamp(64px, 8vw, 96px)',
        'section-lg': 'clamp(80px, 10vw, 128px)',
        gutter: 'clamp(20px, 4vw, 48px)',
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
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        full: '999px',
      },
      borderWidth: {
        emphasis: '1.5px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 #171E220D',
        sm: '0 2px 8px -2px #171E2214',
        md: '0 8px 24px -8px #171E221F',
        lg: '0 16px 48px -12px #171E2229',
      },
      backgroundImage: {
        // CR-06: texto branco sobre foto exige scrim medido, nao sorte no pixel da foto.
        scrim: 'linear-gradient(180deg, rgba(23,30,34,0) 0%, rgba(23,30,34,0.70) 55%, rgba(23,30,34,0.70) 100%)',
        'scrim-side': 'linear-gradient(90deg, rgba(23,30,34,0.85) 0%, rgba(23,30,34,0.55) 45%, rgba(23,30,34,0) 100%)',
        'scrim-tile': 'linear-gradient(180deg, rgba(23,30,34,0) 35%, rgba(23,30,34,0.72) 100%)',
      },
      transitionDuration: {
        instant: '100ms',
        fast: '180ms',
        base: '280ms',
        slow: '420ms',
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
