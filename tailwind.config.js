/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#16424E',
          dark: '#10323B',
          deep: '#0A2128',
          tint: '#E3EFF2',
        },
        canvas: {
          DEFAULT: '#F7FAF9',
          warm: '#EEF4F2',
        },
        ink: '#111E22',
        muted: '#526469',
        accent: {
          DEFAULT: '#D4895A',
          dark: '#BA7245',
          light: '#E8AC7E',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 18px 45px -18px rgba(10, 33, 40, 0.16)',
        card: '0 10px 30px -12px rgba(16, 50, 59, 0.1)',
      },
    },
  },
  plugins: [],
};
