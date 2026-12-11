/** @type {import('tailwindcss').Config} */
// Design tokens live here. Flutter (Phase 3) should copy these same values.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E', // teal 700
          hover: '#115E59',
          soft: '#CCFBF1',
        },
        secondary: {
          DEFAULT: '#D97706', // amber 600
          soft: '#FEF3C7',
        },
        background: '#FAFAF9',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#1C1917', // main text
          muted: '#78716C',
        },
        line: '#E7E5E4', // borders
        danger: '#DC2626',
        success: '#16A34A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        control: '12px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(28,25,23,0.04), 0 4px 16px rgba(28,25,23,0.06)',
      },
    },
  },
  plugins: [],
};
