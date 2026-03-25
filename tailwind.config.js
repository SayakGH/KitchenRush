/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ['"Fredoka One"', 'cursive'],
        outfit: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: {
          light: '#FFF0F0',
          DEFAULT: '#FF6B6B',
          dark: '#EE5253',
        },
        secondary: {
          light: '#EFFFF4',
          DEFAULT: '#1DD1A1',
          dark: '#10AC84',
        },
        accent: {
          yellow: '#FECA57',
          orange: '#FF9F43',
          blue: '#54A0FF',
          purple: '#5F27CD',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F8F9FA',
          muted: '#E9ECEF',
        },
        background: '#F0F2F5',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'cute': '0 4px 0 0 rgba(0, 0, 0, 0.1)',
        'cute-hover': '0 6px 0 0 rgba(0, 0, 0, 0.1)',
        'cute-active': '0 2px 0 0 rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
