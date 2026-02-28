import { getdata } from '../utils/getdata.js'
import { sendresponse } from '../utils/sendrespons.js'
import { parsejsonbody } from '../utils/parsejsonbody.js'
import { addnewsighting } from '../utils/newsighting.js';
import { sanitize } from '../utils/sanitizeinpput.js'
import { sightingevent } from '../events/sightingevents.js';
import { stories } from '../data/stories.js';

export async function handleget(res){
    const data= await getdata()
    const content= JSON.stringify(data)
    sendresponse(res,200,'application/json',content)
}
export async function handlepost(req,res){
    try{

        const parsedbody= await parsejsonbody(req)
        const sanitize_body=sanitize(parsedbody)
        await addnewsighting(sanitize_body)
        sightingevent.emit('sighting-added',sanitize_body)
        sendresponse(res,201,'application/json',JSON.stringify(sanitize_body))
    }catch(err){
        sendresponse(res,500,'application/json',JSON.stringify({error:err}))

    }

}

// export async function  handlenews(req,res) {
//     res.statusCode=200

//     res.setHeader('Content-Type','text/event-stream')
//     res.setHeader('Cache-Control','no-cache')
//     res.setHeader('Connection','keep-alive')
//     setInterval(() => {
//         let randomindex=Math.floor(Math.random()*stories.length)
//         res.write(`data: ${JSON.stringify({
//             event:'News-Update',
//             story:stories[randomindex]
//         })}\n\n`)
//     }, 2000);
// }
export async function handlenews(req, res) {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const intervalId = setInterval(() => {
        let randomindex = Math.floor(Math.random() * stories.length);
        
        // Protocol: Custom event name followed by the data
        res.write(`event: News-Update\n`);
        res.write(`data: ${JSON.stringify({ story: stories[randomindex] })}\n\n`);
    }, 2000);

    req.on('close', () => {
        clearInterval(intervalId);
        res.end();
    });
}