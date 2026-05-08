import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'natural-bg': '#F5F2ED',
        'natural-text': '#3A3A30',
        'natural-accent': '#5A5A40',
        'natural-accent-muted': 'rgba(90, 90, 64, 0.15)',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(90, 90, 64, 0.08)',
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Noto Serif Thai"', 'serif'],
        sans: ['"Noto Sans SC"', '"Noto Sans Thai"', 'sans-serif'],
      },
    },
  },
} satisfies Config;
