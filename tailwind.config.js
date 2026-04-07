/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
  colors: {
    'teal-primary': '#0891B2',
    'teal-dark': '#0E7490',
    'teal-light': '#06B6D4',
    'sage': '#84CC16',
    'sage-light': '#BEF264',
    'sage-muted': '#65A30D',
    'coral': '#FB7185',
    'coral-light': '#FCA5A5',
    'neutral-50': '#FAFAFA',
    'neutral-100': '#F5F5F5',
    'neutral-200': '#E5E5E5',
    'text-primary': '#111827',
    'text-secondary': '#374151',
    'text-muted': '#6B7280',
  },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'bloom': '0 8px 40px rgba(8, 145, 178, 0.10)',
        'bloom-lg': '0 20px 60px rgba(8, 145, 178, 0.15)',
        'sage': '0 4px 20px rgba(132, 204, 22, 0.3)',
      },
      animation: {
        'float-up': 'floatUp 4s ease-in-out infinite',
        'float-down': 'floatDown 5s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
        'wiggle': 'wiggle 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};