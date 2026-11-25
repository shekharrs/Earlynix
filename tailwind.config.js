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
          midnight: '#171B35',
          deep: '#222744',
          tangerine: '#F47A20',
          'tangerine-hover': '#E06522',
          'tangerine-light': '#FDF2EC',
          ivory: '#FAFAF9',
          surface: '#FFFFFF',
          text: '#111827',
          'text-muted': '#6B7280',
          border: '#E5E7EB',
          'border-light': '#F3F4F6',
          success: '#10B981',
          error: '#EF4444',

          // Alternate tokens
          paper: '#FAFAF9',
          ink: '#111827',
          forest: '#10B981',
          orange: '#F47A20',
          navy: '#171B35',
        },
      },
      fontFamily: {
        serif: [
          'Newsreader',
          'Georgia',
          'serif',
        ],
        display: [
          'Newsreader',
          'Georgia',
          'serif',
        ],
        heading: [
          'Newsreader',
          'Georgia',
          'serif',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.02)',
        'pill': '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 16px -2px rgba(0, 0, 0, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 20px 30px -10px rgba(0, 0, 0, 0.1), 0 10px 15px -5px rgba(0, 0, 0, 0.04)',
        'popover': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        'card': '20px',
        'pill': '9999px',
        'btn': '12px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(10px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 2s infinite',
        'float-reverse': 'float-reverse 7s ease-in-out 1s infinite',
      },
    },
  },
  plugins: [],
}
