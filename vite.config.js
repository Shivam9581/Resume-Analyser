import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// No proxy needed here — there's no backend. Everything runs client-side.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
