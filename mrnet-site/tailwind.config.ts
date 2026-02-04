import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c7cfc7',
          300: '#a3afa3',
          400: '#7a8a7a',
          500: '#5f6f5f',
          600: '#4a594a',
          700: '#3d483d',
          800: '#323a32',
          900: '#2a312a',
        },
        pearl: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsla(145, 20%, 85%, 1) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(0, 0%, 90%, 1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(145, 15%, 88%, 1) 0px, transparent 50%)',
        'mesh-gradient-dark': 'radial-gradient(at 40% 20%, hsla(145, 10%, 30%, 0.4) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(0, 0%, 20%, 0.4) 0px, transparent 50%)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
