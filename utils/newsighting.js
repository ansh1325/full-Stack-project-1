import { getdata } from "./getdata.js";
import path from 'node:path'
import fs from 'node:fs/promises'
export async function addnewsighting(parsedbody){
try {
    const sighting = await getdata()
    sighting.push(parsedbody)
    const pathjson=path.join("data","data.json")
    await fs.writeFile(pathjson,JSON.stringify(sighting,null,2),'utf-8')

} catch (err) {
    throw new Error(err)
    
}
}