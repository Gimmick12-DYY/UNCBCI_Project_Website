/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        unc: {
          DEFAULT: '#4B9CD3',
          dark: '#13294B',
          light: '#E6F3FF',
          // Accessible Carolina Blue for text and filled buttons: 5.7:1 on white (WCAG 2.2 AA).
          // Plain `unc` (#4B9CD3) is 3.0:1 on white, so keep it for decoration only.
          ink: '#1F6BA5',
        },
        slate: {
          950: '#0a0f1a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-dm-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 10px 25px rgba(0,0,0,0.08), 0 4px 10px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
};
