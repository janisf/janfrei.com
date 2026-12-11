/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './source/**/*.html',
    './source/**/*.js',
  ],
  future: {
    // hover: styles only on devices that can hover, so tapped tiles don't stay lit
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        // Social brand colours (hover/focus backgrounds of the icon tiles)
        claude: '#D97757',
        linkedin: '#1178B3',
        github: '#333',
        instagram: '#E4445C',
        telegram: '#2999D1',
        nomadlist: '#ff4742',
        x: '#000000',
        codeable: '#165260',
        // Page palette: CSS variables in main.css that follow the colour theme
        page: 'var(--page)',
        card: 'var(--card)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        soft: 'var(--soft)',
        tile: 'var(--tile)',
        icon: 'var(--icon)',
        hair: 'var(--hair)',
        handle: 'var(--handle)',
        // Amber of the band and the "Save my contact" button (same in both themes)
        accent: '#fbbf24',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        hair: 'inset 0 0 0 1px var(--hair)',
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
