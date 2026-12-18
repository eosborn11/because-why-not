/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      // Mirrors src/constants/colors.ts and fonts.ts. Keep them in sync (Tailwind's config is plain JavaScript, so it cannot import the TypeScript files).
      colors: {
        night: '#0D0B19',
        panel: '#171329',
        raised: '#211938',
        line: '#393052',
        ink: '#FCF7FF',
        muted: '#BEB3D0',
        quiet: '#A99DBF',
        dark: '#180B25',
        error: '#FF6B7A',
        pink: '#FF4FD8',
        violet: '#9D5CFF',
        cyan: '#1EF0FF',
        blue: '#3D7BFF',
        lime: '#B6FF1A',
        teal: '#14F0B0',
        orange: '#FF8A1F',
        hot: '#FF1F9E',
        gold: '#FFD41F',
        lilac: '#BE9BFF',
      },
      fontFamily: {
        display: ['SpaceGrotesk_700Bold'],
        bold: ['Inter_600SemiBold'],
        regular: ['Inter_400Regular'],
        mono: ['SpaceMono_700Bold'],
      },
    },
  },
  plugins: [],
};
