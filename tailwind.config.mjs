/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // ECLIPSE — espaço profundo
        space: {
          DEFAULT: '#060A10',
          900: '#05090E',
          800: '#070B10',
          700: '#0A1119',
        },
        bone: {
          DEFAULT: '#F2F0E9',
          200: '#F1E7CF',
        },
        gold: {
          DEFAULT: '#D9AF75',
          400: '#EACB97',
          600: '#A97C36',
        },
        teal: {
          DEFAULT: '#183438',
          500: '#123338',
          300: '#5B94A6',
        },
        cream: {
          50: '#FBFAF7',
          100: '#F2F0E9',
          200: '#EAE6DA',
          300: '#DEDEDA',
        },
        black: {
          900: '#060A10',
          800: '#0A1119',
          700: '#111820',
        },
        fg: {
          DEFAULT: '#F2F0E9',
          secondary: '#9AA1A6',
          tertiary: '#5F666B',
          muted: '#9AA1A6',
          inverse: '#060A10',
        },
        border: {
          DEFAULT: '#3A3F44',
          subtle: 'rgba(242, 240, 233, 0.07)',
          ghost: 'rgba(242, 240, 233, 0.04)',
        },
        surface: {
          DEFAULT: '#0A1119',
          dark: '#05090E',
          ghost: 'rgba(242, 240, 233, 0.03)',
          subtle: 'rgba(242, 240, 233, 0.04)',
        },
        accent: {
          DEFAULT: '#D9AF75',
          hover: '#EACB97',
        },
        status: {
          ok: '#5FBF8F',
          warn: '#D9AF75',
        },
      },
      maxWidth: {
        container: '1280px',
        prose: '640px',
      },
      letterSpacing: {
        tightish: '-0.02em',
        tighter2: '-0.05em',
        label: '0.18em',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: '640px',
            color: theme('colors.fg.secondary'),
            'h1, h2, h3, h4': {
              fontFamily: theme('fontFamily.display').join(', '),
              fontWeight: '500',
              letterSpacing: '-0.03em',
              color: theme('colors.fg.DEFAULT'),
            },
            strong: { color: theme('colors.fg.DEFAULT') },
            a: {
              color: theme('colors.accent.DEFAULT'),
              textDecoration: 'underline',
              textDecorationThickness: '1px',
              textUnderlineOffset: '3px',
            },
            h2: { fontSize: '1.875rem', marginTop: '3rem', marginBottom: '1rem' },
            h3: { fontSize: '1.5rem', marginTop: '2rem', marginBottom: '0.75rem' },
            p: { lineHeight: '1.75' },
            code: {
              fontFamily: theme('fontFamily.mono').join(', '),
              fontSize: '0.875em',
              backgroundColor: 'rgba(242, 240, 233, 0.06)',
              padding: '0.125rem 0.375rem',
              borderRadius: '0.25rem',
              color: theme('colors.accent.400'),
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            pre: {
              backgroundColor: '#05090E',
              border: '1px solid rgba(242, 240, 233, 0.10)',
              color: '#e6edf3',
              padding: '1rem 1.25rem',
              borderRadius: '0.375rem',
              overflowX: 'auto',
              fontSize: '0.875rem',
              lineHeight: '1.6',
            },
            'pre code': { backgroundColor: 'transparent', padding: '0', color: 'inherit' },
            blockquote: {
              borderLeftColor: theme('colors.accent.DEFAULT'),
              fontStyle: 'normal',
              color: theme('colors.fg.secondary'),
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
