import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // Đường dẫn tương đối để deploy được trên GitHub Pages (sub-path repo)
  base: "./",
  plugins: [react()],
});
