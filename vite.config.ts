import vinext from "vinext";
import { defineConfig } from "vite";

export default defineConfig({
  optimizeDeps: {
    exclude: ["@tanstack/react-query", "@tanstack/react-query-devtools"],
  },
  plugins: [vinext()],
});
