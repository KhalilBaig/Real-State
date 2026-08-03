import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // GitHub Pages repository name
  base: "/Real-State/",

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("react-router") ||
              id.includes("/react/") ||
              id.includes("/react-dom/")
            ) {
              return "vendor";
            }
            if (id.includes("framer-motion")) return "motion";
            if (id.includes("swiper")) return "swiper";
            if (id.includes("recharts") || id.includes("d3-")) return "charts";
          }
        },
      },
    },
  },
});