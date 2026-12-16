/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "Cambria", "serif"],
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        forest: {
          950: "#0F241A",
          900: "#173326",
          800: "#1F4433",
          700: "#2B5A44",
          600: "#397358",
        },
        sage: {
          50: "#F2F6F3",
          100: "#E1EBE3",
          200: "#C5D7C9",
          300: "#9EBBA5",
          400: "#7D9B84",
          500: "#5F7E67",
        },
        cream: {
          50: "#FCFBF8",
          100: "#FAF7F2",
          200: "#F3EDE2",
          300: "#E8DFCF",
        },
        sand: {
          200: "#E5DAC8",
          300: "#D5C7B2",
          400: "#B8A890",
        },
        gold: {
          200: "#EFE1BF",
          300: "#DEC48A",
          400: "#CAA864",
          500: "#B89650",
          600: "#9A7A3A",
          700: "#7C602B",
        },
        charcoal: {
          900: "#1F1D1A",
          800: "#2F2C27",
          600: "#5E584F",
          500: "#787166",
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "2.5rem",
        },
        screens: {
          xl: "1280px",
          "2xl": "1380px",
        },
      },
      boxShadow: {
        soft: "0 10px 35px -10px rgba(23, 51, 38, 0.08)",
        elevated: "0 20px 50px -15px rgba(23, 51, 38, 0.14)",
        gold: "0 10px 25px -8px rgba(184, 150, 80, 0.35)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gentle-zoom": {
          "0%": { transform: "scale(1.06)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "gentle-zoom": "gentle-zoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};
