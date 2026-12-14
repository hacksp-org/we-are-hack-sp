/**
 * Hack SP brand tokens. The site is dark: `ink` is the page, `card` and `line`
 * sit one step above it, and red is the only accent. Event colours (Fóton, DRX,
 * Daydream) are not here: they come from `src/content/eventThemes.ts` because
 * they follow the events, not the site.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#151515',
        deep: '#0f0f0f',
        card: '#1f1f1f',
        line: '#303030',
        muted: '#c4c4c4',
        faint: '#9c9c9c',
        red: { DEFAULT: '#FA1629', soft: '#ff6b77', pale: '#ff8a94', dark: '#d60a1e' },
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { shell: '1240px', prose: '760px' },
      borderRadius: { card: '26px', panel: '32px' },
      letterSpacing: { tightest: '-0.03em' },
    },
  },
  plugins: [],
};
