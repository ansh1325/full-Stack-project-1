import http from 'node:http'
import path from 'node:path'
import { servestatic } from './utils/servestatic.js'
import { handleget,handlepost,handlenews } from './handlers/routehandler.js'
import { addnewsighting } from './utils/newsighting.js'

const port=8000
const __dirname=import.meta.dirname
const server=http.createServer(async (req,res)=>{

    if(req.url==='/api'){
        if( req.method==='GET'){

            return await handleget(res)
        }else if(req.method==='POST'){
            return await handlepost(req,res)
        }
    }else if(!req.url.startsWith('/api')){

        return await servestatic(req,res,__dirname)
    }else if(req.url==='api/news'){
        handlenews(req,req)
    }

    // let pathtoresource=path.join(__dirname,"public","index.html")
    
    
    // res.write('<html><h1>this is server</h1></html>')
    
})

server.listen(port,()=>console.log(`listening onn ${port}`))