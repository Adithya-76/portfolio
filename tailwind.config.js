/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        tag: 'var(--bg-tag)',
        line: 'var(--border-line)',
        ink: 'var(--text-ink)',
        muted: 'var(--text-muted)',
        fjord: 'var(--accent-fjord)',
        driftwood: 'var(--accent-driftwood)',
      },
    },
  },
  plugins: [],
};
