/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Kid-friendly bubbly display font
        baloo: ['"Baloo 2"', 'cursive'],
        nunito: ['Nunito', 'sans-serif'],
        // Keep fredoka as alias for backwards compat
        fredoka: ['"Baloo 2"', 'cursive'],
        outfit: ['Nunito', 'sans-serif'],
      },
      colors: {
        // Pastel candy palette — playful, girly, joyful
        candy: {
          pink:   '#FF8ED4',
          purple: '#C084FC',
          blue:   '#67E8F9',
          yellow: '#FDE68A',
          green:  '#86EFAC',
          orange: '#FCA5A5',
          peach:  '#FDBA74',
        },
        primary: {
          light:   '#FFE4F3',
          DEFAULT: '#FF8ED4',
          dark:    '#E879B9',
        },
        secondary: {
          light:   '#EDE9FE',
          DEFAULT: '#A78BFA',
          dark:    '#7C3AED',
        },
        background: '#FFF0FA',
        surface: {
          DEFAULT: '#FFFFFF',
          soft:    '#FFF7FD',
        },
      },
      backgroundImage: {
        'candy-gradient': 'linear-gradient(135deg, #FFE4F3 0%, #EDE9FE 50%, #E0F2FE 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'wiggle': 'wiggle 0.6s ease-in-out infinite',
        'pop': 'pop 0.3s cubic-bezier(0.36, 0.07, 0.19, 0.97)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-6deg)' },
          '50%':     { transform: 'rotate(6deg)' },
        },
        pop: {
          '0%':   { transform: 'scale(1)' },
          '50%':  { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        }
      },
      boxShadow: {
        'candy': '0 4px 0 0 rgba(168, 85, 152, 0.2)',
        'candy-active': '0 2px 0 0 rgba(168, 85, 152, 0.2)',
      }
    },
  },
  plugins: [],
}
