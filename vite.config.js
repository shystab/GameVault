import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  plugins:[vue()], publicDir:false,define:{'process.env.NODE_ENV':'"production"' },
  build:{outDir:'ui',emptyOutDir:false,target:'es2022',
    lib:{entry:'frontend/main.ts',formats:['es'],fileName:()=> 'app.js'}}
})
