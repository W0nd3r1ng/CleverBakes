import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { copyFileSync, existsSync, mkdirSync } from 'fs'
import { readdirSync, statSync } from 'fs'
import { join } from 'path'

// Plugin to copy static admin files and JSON templates to dist
const copyAdminFiles = () => {
  return {
    name: 'copy-admin-files',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist')
      const filesToCopy = [
        'admin.css',
        'admin.js',
        'public-sync.js',
        'products.json',
        'reviews.json',
        'orders.json'
      ]
      
      filesToCopy.forEach(file => {
        const src = resolve(__dirname, file)
        const dest = resolve(distDir, file)
        if (existsSync(src)) {
          try {
            copyFileSync(src, dest)
            console.log(`✓ Copied ${file} to dist`)
          } catch (err) {
            console.warn(`Failed to copy ${file}:`, err)
          }
        }
      })
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), copyAdminFiles()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin.html'),
        'admin-login': resolve(__dirname, 'admin-login.html')
      }
    }
  }
})

