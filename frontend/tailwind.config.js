/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0f172a',
          700: '#1f2937',
          500: '#4b5563',
          300: '#9ca3af',
          100: '#e5e7eb'
        },
        accent: {
          500: '#1f8adc',
          400: '#38a0f5',
          200: '#bfdbfe'
        },
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444'
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(0,0,0,0.04)',
        card: '0 6px 18px rgba(0,0,0,0.06)'
      }
    }
  },
  plugins: []
};
