import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// BASE_PATH lets the same build run at a domain root ("/") or under a
// GitHub Pages project path ("/personal-site/").
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  plugins: [react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 1000 },
});
