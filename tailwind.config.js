/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
        mono: ['DM Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: '#080810',
        amberx: '#F59E0B',
        cyanx: '#22D3EE',
        surface: '#0F0F1A',
        surface2: '#16162A',
        cyberRed: '#EF4444',
        cyberGreen: '#10B981',
      },
      boxShadow: {
        dramatic:
          '0 30px 80px rgba(0, 0, 0, 0.55), 0 10px 30px rgba(245, 158, 11, 0.15)',
      },
    },
  },
  plugins: [],
}

