import { localGemini } from "./gemini-local.js";
import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
export default defineConfig({ plugins: [tailwind(), localGemini()] });
