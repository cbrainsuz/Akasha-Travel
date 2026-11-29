/** Akasha Travel – Tailwind config (same tokens as the original static site) */
module.exports = {
  content: ['./src/**/*.{astro,ts,js,html}', './public/assets/js/*.js'],
  theme: {
    extend: {
      colors: { brand: '#4997D3', 'brand-dark': '#3A84BE', ink: '#222222', muted: '#6B6B6B', soft: '#F5F5F5' },
      fontFamily: { oswald: ['Oswald', 'sans-serif'], sans: ['Poppins', 'sans-serif'] },
      maxWidth: { site: '1520px' },
      boxShadow: { card: '0 10px 40px rgba(0,0,0,0.08)', soft: '0 20px 50px rgba(0,0,0,0.06)' },
    },
  },
  plugins: [],
};
