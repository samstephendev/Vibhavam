// Theme-aware colours read RGB channels from CSS variables so opacity (bg-surface/95) still works.
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
// Design tokens live here. Flutter (Phase 3) should copy these same values.
// Primary red comes from the Vaibhavam logo. Hex values for both modes are in src/index.css.
export default {
  darkMode: 'class', // .dark on <html>; light/dark values live as CSS variables in src/index.css
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E3000F', // Vaibhavam red
          hover: '#C0000D',
          soft: v('primary-soft'),
        },
        // Decoration only (icons, numbers, highlights). Buttons and links stay red.
        accent: {
          DEFAULT: v('accent'), // marigold fill
          on: v('on-accent'), // text or icon on an accent fill
          soft: v('accent-soft'),
          text: v('accent-text'), // accent readable as text
        },
        secondary: {
          DEFAULT: v('secondary'),
          soft: v('secondary-soft'),
        },
        background: v('background'),
        surface: v('surface'),
        ink: {
          DEFAULT: v('ink'),
          muted: v('ink-muted'),
        },
        line: v('line'),
        success: v('success'),
      },
      // text-primary uses a red that stays readable in both modes; bg-primary stays logo red.
      textColor: {
        primary: { DEFAULT: v('primary-text') },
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
