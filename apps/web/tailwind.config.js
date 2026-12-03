/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Rightfit.so Core Tokens
        background: '#000000',
        foreground: '#eeeeee',
        card: {
          DEFAULT: '#191919',
          foreground: '#eeeeee',
        },
        popover: {
          DEFAULT: '#191919',
          foreground: '#eeeeee',
        },
        primary: {
          DEFAULT: '#eeeeee',
          foreground: '#000000',
        },
        secondary: {
          DEFAULT: '#222222',
          foreground: '#b5b5b5',
        },
        muted: {
          DEFAULT: '#2a2a2a',
          foreground: '#959595',
        },
        accent: {
          DEFAULT: '#222222',
          foreground: '#eeeeee',
          blue: '#3080ff',
        },
        destructive: {
          DEFAULT: '#e5484d',
          foreground: '#ffffff',
        },
        border: '#2a2a2a',
        input: '#2a2a2a',
        ring: '#b5b5b5',

        // Rightfit Signature Electric Blue
        'site-blue': {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bedbff',
          300: '#90c5ff',
          400: '#54a2ff',
          500: '#3080ff',
          600: '#155dfc',
          700: '#1447e6',
          800: '#193cb8',
          950: '#162456',
        },

        // Backward compatibility mappings styled with Rightfit obsidian/electric palette
        brand: {
          midnight: '#000000',
          deep: '#191919',
          tangerine: '#3080ff',
          'tangerine-hover': '#155dfc',
          'tangerine-light': 'rgba(48, 128, 255, 0.12)',
          ivory: '#000000',
          surface: '#191919',
          text: '#eeeeee',
          'text-muted': '#959595',
          border: '#2a2a2a',
          'border-light': '#313131',
          'border-subtle': '#222222',
          success: '#4ade80',
          error: '#e5484d',
          paper: '#111111',
          ink: '#eeeeee',
          forest: '#22c55e',
          'forest-hover': '#16a34a',
          sage: '#2a2a2a',
          'sage-light': '#191919',
          brass: '#fbbf24',
          'brass-light': '#2a2a2a',
          muted: '#959595',
          navy: '#000000',
          'navy-dark': '#000000',
          'navy-light': '#191919',
          orange: '#3080ff',
          'orange-hover': '#155dfc',
          'orange-light': 'rgba(48, 128, 255, 0.12)',
          bg: '#000000',
        },
      },
      fontFamily: {
        heading: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        display: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      fontWeight: {
        '510': '510',
        '590': '590',
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      letterSpacing: {
        'display': '-0.022em',
        'button': '-0.011em',
      },
      boxShadow: {
        'subtle': '0 0 0 1px rgba(255, 255, 255, 0.08)',
        'card': '0 0 0 1px rgba(255, 255, 255, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 0 0 1px rgba(255, 255, 255, 0.16), 0 12px 28px -6px rgba(0, 0, 0, 0.6)',
        'popover': '0 0 0 1px rgba(255, 255, 255, 0.12), 0 24px 38px -8px rgba(0, 0, 0, 0.8)',
        'mockup': 'rgba(11, 13, 24, 0.06) 0px 0px 0px 1px, rgba(11, 13, 24, 0.024) 0px 1px 2px, rgba(11, 13, 24, 0.03) 0px 3px 6px, rgba(11, 13, 24, 0.035) 0px 8px 14px, rgba(11, 13, 24, 0.04) 0px 16px 28px',
      },
      borderRadius: {
        'card': '16px',
        'btn': '9999px',
        'input': '10px',
      },
    },
  },
  plugins: [],
}
