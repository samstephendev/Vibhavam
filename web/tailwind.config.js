// Theme-aware colours read RGB channels from CSS variables so opacity (bg-surface/95) still works.
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
// Design tokens live here. Flutter (Phase 3) should copy these same values.
// Colours come from the Vaibhavam logo and company profile.
export default {
  darkMode: 'class', // .dark on <html>; light/dark values live as CSS variables in src/index.css
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E3000F', // Vaibhavam red
          hover: '#C0000D',
          soft: v('primary-soft'), // light #FDE8EA
        },
        secondary: {
          DEFAULT: v('secondary'), // logo black #1A1A18
          soft: v('secondary-soft'), // light #F2F2F0
        },
        background: v('background'), // light #FAFAF9
        surface: v('surface'), // light #FFFFFF
        ink: {
          DEFAULT: v('ink'), // light #1A1A18
          muted: v('ink-muted'), // light #6B6B66
        },
        line: v('line'), // light #ECECEA
        success: v('success'), // light #15803D
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        control: '12px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26,26,24,0.04), 0 4px 16px rgba(26,26,24,0.06)',
      },
    },
  },
  plugins: [],
};
