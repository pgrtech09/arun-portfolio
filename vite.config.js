import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base '/' suits the user site https://pgrtech09.github.io (repo named pgrtech09.github.io)
export default defineConfig({ plugins: [react()], base: '/arun-portfolio/' })
