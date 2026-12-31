import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages 部署在 /frontend-quest/ 子路径下。
// 使用相对路径 './'，这样本地预览和线上 Pages 都能正确加载静态资源。
export default defineConfig({
  base: './',
  plugins: [react()],
})
