/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Design Tokens from Brief
          midnight: '#171B35',
          deep: '#222744',
          tangerine: '#F47A38',
          'tangerine-hover': '#E06522',
          'tangerine-light': '#FDF2EC',
          ivory: '#F8F7F3',
          surface: '#FFFFFF',
          text: '#171923',
          'text-muted': '#73788A',
          border: '#E7E7E2',
          'border-light': '#EFEFEA',
          success: '#23865B',
          error: '#D64545',

          // Aliases for seamless component compatibility
          navy: '#171B35',
          'navy-dark': '#111428',
          'navy-light': '#222744',
          orange: '#F47A38',
          'orange-hover': '#E06522',
          'orange-light': '#FDF2EC',
          bg: '#F8F7F3',
        },
      },
      fontFamily: {
        heading: [
          'Manrope',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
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
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(23, 27, 53, 0.04)',
        'card': '0 2px 8px -2px rgba(23, 27, 53, 0.05), 0 1px 4px -1px rgba(23, 27, 53, 0.03)',
        'card-hover': '0 12px 28px -6px rgba(23, 27, 53, 0.08), 0 4px 10px -2px rgba(23, 27, 53, 0.04)',
        'popover': '0 24px 38px -8px rgba(23, 27, 53, 0.12), 0 8px 16px -4px rgba(23, 27, 53, 0.06)',
      },
      borderRadius: {
        'card': '12px',
        'input': '8px',
      },
    },
  },
  plugins: [],
}
