import type { Config } from 'tailwindcss'

// Palette and type follow the Squarespace "Quinn" template, recoloured in navy: the main colour for text on
// off-white, light grey bands between sections, a tight bold grotesk for display type and an
// italic Garamond for small labels. Change the colours here to re-skin the whole site.
// The main colour comes from a CSS variable so the shade picker can swap it live.
const accent = 'rgb(var(--accent) / <alpha-value>)'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent,
        paper: '#FDFDFD',
        // Secondary background (Sage), set as --band in globals.css.
        band: 'rgb(var(--band) / <alpha-value>)',
        ink: '#0B0B0B',
        // Older pages (gallery, contact) still use these names; they map onto the new palette.
        navy: { DEFAULT: accent, light: accent, 50: '#F6F6F6' },
        gold: { DEFAULT: accent, light: accent, dark: accent },
        cream: '#FDFDFD',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        label: ['var(--font-label)', 'Garamond', 'Georgia', 'serif'],
        sans: ['"Helvetica Neue"', 'Helvetica', 'var(--font-display)', 'Arial', 'sans-serif'],
        serif: ['var(--font-display)', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      spacing: { gutter: '4vw' },
    },
  },
  plugins: [],
}
export default config
