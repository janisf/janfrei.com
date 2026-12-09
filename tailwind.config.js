/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './source/**/*.html',
    './source/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        // Social brand colours (hover/focus backgrounds of the icon links)
        facebook: '#4469B0',
        linkedin: '#1178B3',
        github: '#333',
        instagram: '#E4445C',
        telegram: '#2999D1',
        nomadlist: '#ff4742',
        x: '#000000',
        codeable: '#165260',
        // Page palette
        cream: '#f7f6f2',
        ink: '#15181d',
        muted: '#5d6570',
        faint: '#8a919b',
        line: '#e4e1d9',
        accent: '#f2b544',
        'accent-ink': '#1a1405',
        'accent-text': '#a3600a',
      },
      keyframes: {
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      animation: {
        fade: 'fade .15s ease-out',
      },
    },
  },
  plugins: [],
};
