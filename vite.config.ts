import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import qrMenuAssetsPlugin from "./scripts/qr-menu-assets-plugin.mjs";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), qrMenuAssetsPlugin()],
  base: "/yedoy-qr-menu/",
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});
