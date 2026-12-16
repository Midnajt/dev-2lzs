import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({root:"client",base:process.env.VITE_BASE || "./",plugins:[react(),tailwindcss()],build:{outDir:"../dist",emptyOutDir:true}});
