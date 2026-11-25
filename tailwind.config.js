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
          // Editorial Identity Design Tokens (Final Palette)
          paper: '#F5F3ED',
          ink: '#20241F',
          forest: '#466653',
          'forest-hover': '#354F3E',
          sage: '#DCE4D2',
          'sage-light': '#EEF2E8',
          brass: '#B68A58',
          'brass-light': '#F6EFE6',
          white: '#FFFFFF',
          muted: '#6D726A',
          border: '#E5E2D9',
          'border-subtle': '#ECE9E0',
          success: '#23865B',
          error: '#B83D3D',

          // Backward-compatible semantic aliases
          navy: '#20241F',
          orange: '#466653',
          tangerine: '#466653',
          ivory: '#F5F3ED',
          surface: '#FFFFFF',
          text: '#20241F',
          'text-muted': '#6D726A',
        },
      },
      fontFamily: {
        display: [
          'Newsreader',
          'Georgia',
          'Cambria',
          'serif',
        ],
        serif: [
          'Newsreader',
          'Georgia',
          'serif',
        ],
        sans: [
          '"DM Sans"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        heading: [
          'Newsreader',
          'Georgia',
          'serif',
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
        'subtle': '0 1px 2px 0 rgba(32, 36, 31, 0.03)',
        'card': '0 2px 8px -2px rgba(32, 36, 31, 0.04), 0 1px 3px -1px rgba(32, 36, 31, 0.02)',
        'card-hover': '0 10px 24px -4px rgba(32, 36, 31, 0.06), 0 2px 6px -2px rgba(32, 36, 31, 0.02)',
        'popover': '0 20px 32px -8px rgba(32, 36, 31, 0.08)',
      },
      borderRadius: {
        'card': '12px',
        'btn': '8px',
      },
      maxWidth: {
        'content': '1200px',
      },
    },
  },
  plugins: [],
}
