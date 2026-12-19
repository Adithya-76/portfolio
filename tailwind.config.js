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
        base: 'var(--bg-base)',
        surface: 'var(--bg-surface)',
        tag: 'var(--bg-tag)',
        border: 'var(--border)',
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        'accent-primary': 'var(--accent-primary)',
        'accent-primary-text': 'var(--accent-primary-text)',
        'accent-warm': 'var(--accent-warm)',
        'accent-ai': 'var(--accent-ai)',
      },
    },
  },
  plugins: [],
};
