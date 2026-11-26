import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Deployed at the root of paradoxmoth.github.io, so `base` stays "/".
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
