import { localGemini } from "./gemini-local.js";
import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  define: {
    __CLOUD_GEMINI__: JSON.stringify(
      process.env.VERCEL_ENV === "production" &&
        !!process.env.GEMINI_API_KEY &&
        !!process.env.WRITEWISE_ACCESS_CODE,
    ),
  },
  plugins: [tailwind(), localGemini()],
});
