export default {
darkMode: ["class"],
content: [
"./src/pages/**/*.{ts,tsx}",
"./src/components/**/*.{ts,tsx}",
"./src/app/**/*.{ts,tsx}",
],
theme: {
container: { center: true, padding: "1rem", screens: { "2xl": "1280px" } },
extend: {
  colors: {
    sand: {
      50:  "#f9f1e6",
      100: "#f3e6d4",
      200: "#ead6ba",
      300: "#dfc29b",
      400: "#caa271",
      500: "#b1844f", // accent (golden brown)
      600: "#996f43",
      700: "#7d5a36",
      800: "#5e4226",
      900: "#3f2c19",
    },
    ink: {
      900: "#1f1f1f",   // page background (charcoal)
    },
    bougie: {
      50:  "#f5eee3",   // light cream
      100: "#efe6d5",   // cream (text on maroon)
      300: "#d9c7b3",
      600: "#7a2b27",
      700: "#6e2320",   // primary maroon
      800: "#591c19",
      900: "#421513",
    },
  },
  fontFamily: {
    sans: ["Inter","ui-sans-serif","system-ui"],
    serif: ["\"Playfair Display\"", "Georgia", "serif"], // headings
  },
  borderRadius: { xl: "1.25rem", "2xl": "1.5rem" },
animation: {
"accordion-down": "accordion-down 0.2s ease-out",
"accordion-up": "accordion-up 0.2s ease-out",
},
keyframes: {
"accordion-down": { from: { height: 0 }, to: { height: "var(--radix-accordion-content-height)" } },
"accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: 0 } },
},
},
},
plugins: [require("tailwindcss-animate")],
} as const