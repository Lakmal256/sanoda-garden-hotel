/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    fontFamily: {
      Inter: ["Inter"],
      roboto: ["Roboto"],
    },
    extend: {
      container: {
        screens: {
          xl: "1440px",
        },
      },
      colors: {
        blue1: "#143A64",
        blue2: "#143A641A",
        blue3: "#14274A",
        orange1: "#F57200",
      },
    },
  },
  plugins: [],
};
