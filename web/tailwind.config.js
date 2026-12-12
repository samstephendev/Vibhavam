/** @type {import('tailwindcss').Config} */
// Design tokens live here. Flutter (Phase 3) should copy these same values.
// Colours come from the Vaibhavam logo and company profile.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E3000F', // Vaibhavam red
          hover: '#C0000D',
          soft: '#FDE8EA',
        },
        secondary: {
          DEFAULT: '#1A1A18', // logo black
          soft: '#F2F2F0',
        },
        background: '#FAFAF9',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#1A1A18',
          muted: '#6B6B66',
        },
        line: '#ECECEA',
        success: '#15803D',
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
