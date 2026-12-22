import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root=path.dirname(fileURLToPath(import.meta.url))
const types={'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.avif':'image/avif'}

// Read-only local data for the browser preview. The desktop app keeps using server.py.
function previewData(){
  return {name:'gamevault-preview',configureServer(server){
    server.middlewares.use((req,res,next)=>{
      const url=new URL(req.url||'/','http://local')
      if(url.pathname==='/'){res.statusCode=302;res.setHeader('Location','/ui/');res.end();return}
      const match=url.pathname.match(/^\/api\/(cards|studios|series|groups|meta)$/)
      if(match){
        const file=path.join(root,'ui',match[1]+'.json')
        res.setHeader('Content-Type','application/json; charset=utf-8')
        fs.createReadStream(file).on('error',()=>{res.statusCode=404;res.end()}).pipe(res)
        return
      }
      if(url.pathname==='/api/mcp-config'){
        res.setHeader('Content-Type','application/json; charset=utf-8')
        res.end(JSON.stringify({mcpServers:{gamevault:{command:'python',args:[path.join(root,'mcp_server.py')]}}}))
        return
      }
      if(url.pathname==='/img'||url.pathname==='/thumb'){
        const id=url.searchParams.get('id')||'',name=url.searchParams.get('f')||''
        const safe=value=>value&&!value.includes('/')&&!value.includes('\\')&&!value.includes('..')
        if(!safe(id)||!safe(name)){res.statusCode=403;res.end();return}
        const file=path.join(root,'assets',id,url.pathname==='/thumb'?'thumb':'',name)
        res.setHeader('Content-Type',types[path.extname(name).toLowerCase()]||'application/octet-stream')
        fs.createReadStream(file).on('error',()=>{res.statusCode=404;res.end()}).pipe(res)
        return
      }
      if(url.pathname.startsWith('/api/')){
        res.statusCode=503
        res.setHeader('Content-Type','application/json; charset=utf-8')
        res.end(JSON.stringify({error:'预览为只读模式，请使用 GameVault 桌面版执行此操作。'}))
        return
      }
      next()
    })
  }}
}

export default defineConfig({
  plugins:[vue(),previewData()],publicDir:false,define:{'process.env.NODE_ENV':'"production"'},
  server:{host:'0.0.0.0',watch:{ignored:['**/.review-*/**','**/.browser-*/**','**/assets/**','**/cards/**']}},
  build:{outDir:'ui',emptyOutDir:false,target:'es2022',
    lib:{entry:'frontend/main.ts',formats:['es'],fileName:()=> 'app.js'}}
})
