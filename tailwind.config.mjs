/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C9A87C',
          hover: '#A88A60',
        },
        secondary: '#EFE8DE',
        accent: '#8B6F5E',
        dark: '#2C1F1A',
        neutral: '#F9F5F1',
        muted: '#9C8A7E',
        espresso: '#2C1F1A',
        cream: '#F9F5F1',
        ivory: '#EFE8DE',
        gold: '#C9A87C',
        taupe: '#9C8A7E',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.15em',
      },
      borderRadius: {
        'card': '16px',
        'button': '40px',
        'image': '12px',
      },
    },
  },
  plugins: [],
};
