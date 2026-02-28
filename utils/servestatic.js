import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import { getContentType } from './getcontenttype.js'
import { sendresponse } from './sendrespons.js'

export async function servestatic(req,res,basedir){
    let publicdir=path.join(basedir,'public')
    let filepath=path.join(publicdir,
        req.url==='/'? 'index.html':req.url)
        const ext=path.extname(filepath)
        const contentype=getContentType(ext)
    try{
        let content=await fs.readFile(filepath)
        sendresponse(res,200,contentype,content)
    }catch(err){
        if(err.code==="ENOENT"){
        let content=await fs.readFile(path.join(publicdir,'404.html'))
        sendresponse(res,200,contentype,content)

        }else{
            sendresponse(res,500,'text/html',`<html><h1> Server Error  ${err.code}</h1></html>`)
        }
    }

}