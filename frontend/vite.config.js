import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In dev, forward /api to the Spring Boot backend on :8080
export default defineConfig({
  base: "./",   // relative paths: works on Cloud Run (/) and GitHub Pages (/repo-name/)
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:8080" } },
  build: { outDir: "dist" }
});
