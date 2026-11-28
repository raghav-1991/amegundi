import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import amegundiImages from "./scripts/vite-plugin-amegundi-images.mjs";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), amegundiImages()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // keep big libraries in their own cacheable chunks
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("gsap")) return "vendor-gsap";
          if (id.includes("swiper")) return "vendor-swiper";
          if (id.includes("/three/")) return "vendor-three"; // only the home gallery uses it (lazy)
          if (id.includes("/cobe/") || id.includes("phenomenon")) return "vendor-cobe"; // home testimonials globe (lazy)
          if (id.includes("/motion/") || id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) return "vendor-motion";
          return "vendor";
        },
      },
    },
  },
});
