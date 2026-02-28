// import path from 'node:path'
// import fs from 'node:fs/promises'

// export async function getdata() {
//     try{
//         let filepath =path.join('data','data.json')
//         let data= await fs.readFile(filepath,'utf8')
//         const parsedata=JSON.parse(data)
//         return parsedata

//     }catch(err){
//         console.log(err)
//         return []
//     }
    
// }
import path from 'node:path'
import fs from 'node:fs/promises'

export async function getdata() {
    // This creates an absolute path: D:\100XDEVELOPER\nodeapp\data\data.json
    const __dirname = import.meta.dirname;
    const filepath = path.join(__dirname, '..', 'data', 'data.json');

    try {
        const data = await fs.readFile(filepath, 'utf8');
        // If file is empty, return empty array so .push() doesn't fail later
        if (!data.trim()) return []; 
        return JSON.parse(data);
    } catch (err) {
        // If the file doesn't exist yet, just return an empty array
        if (err.code === 'ENOENT') return [];
        console.error("Read error:", err);
        return [];
    }
}