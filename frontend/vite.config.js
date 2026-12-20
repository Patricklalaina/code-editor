import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Vite config: React + Tailwind v4 (no tailwind.config file needed).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Forward /api calls to FastAPI in development: no CORS, no hard-coded URL.
    proxy: { "/api": "http://localhost:8000" },
  },
});
