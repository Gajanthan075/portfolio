import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      //colors
      colors: {
        primary: "#F6A64F",
        secondary: "#b56141",
        background: "#fffcfb",
        white: "#fbfbfb",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(to right, #f4a44f, #ac573f)",
      },
    },
  },
  plugins: [react(), tailwindcss()],
});
