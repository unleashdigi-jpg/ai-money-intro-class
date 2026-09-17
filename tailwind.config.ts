import type { Config } from 'tailwindcss';

/**
 * Brand tokens live here — swap these a few values to re-skin the whole page.
 * If the official AI Money / Unleash Academy palette is available, replace `gold` and `ink`.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070A0E',
          900: '#0A0E13',
          850: '#0D131A',
          800: '#121A24',
          700: '#18222F',
        },
        line: '#1E2836',
        mist: '#93A1B1',
        cream: '#EEF2F7',
        gold: {
          DEFAULT: '#E9B44C',
          light: '#F4D28C',
          dark: '#B98A2A',
        },
      },
      fontFamily: {
        sans: ['var(--font-malayalam)', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
