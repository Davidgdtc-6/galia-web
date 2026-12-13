import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // En producción se publica como proyecto de GitHub Pages:
  // https://Davidgdtc-6.github.io/galia-web/
  base: command === "build" ? "/galia-web/" : "/",
  server: {
    host: "127.0.0.1",
    port: 5173,
    allowedHosts: [".trycloudflare.com"],
  },
}));
