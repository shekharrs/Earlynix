/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0A1128',
        dusk: '#272A78',
        afterglow: '#B4476E',
        tangerine: '#FF9A2E',
        coral: '#FF5A6E',
        ink: '#170F24',
        mist: '#E8E9F7',
        'mist-muted': 'rgba(232, 233, 247, 0.72)',
        'mist-faint': 'rgba(232, 233, 247, 0.14)',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      maxWidth: {
        container: '1120px',
      },
      borderRadius: {
        cta: '14px',
      },
      boxShadow: {
        'cta-glow': '0 8px 24px -4px rgba(255, 90, 110, 0.38), 0 2px 6px -1px rgba(255, 154, 46, 0.25)',
        'cta-hover': '0 12px 30px -4px rgba(255, 90, 110, 0.52), 0 4px 10px -2px rgba(255, 154, 46, 0.32)',
      },
    },
  },
  plugins: [],
}
