export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF4EC',
          100: '#FFE6D5',
          200: '#FFCAA8',
          300: '#FFA770',
          400: '#FF8540',
          500: '#FF6B2C',
          600: '#F25416',
          700: '#D9410E',
          800: '#AE3410',
          900: '#8A2C12',
        },
        navy: {
          50: '#F1F5F9',
          100: '#E2E8F0',
          200: '#CBD5E1',
          300: '#94A3B8',
          400: '#64748B',
          500: '#475569',
          600: '#334155',
          700: '#1E293B',
          800: '#0F172A',
          900: '#0B1120',
          950: '#070C18',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 18px 40px -12px rgba(15, 23, 42, 0.16), 0 4px 10px rgba(15, 23, 42, 0.05)',
        glow: '0 12px 32px -8px rgba(255, 107, 44, 0.45)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
