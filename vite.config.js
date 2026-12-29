import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // 4번 문제에서 react-router를 처음 import할 때 생기는 일시적인 에러를 막습니다.
  optimizeDeps: { include: ["react-router"] },
});
