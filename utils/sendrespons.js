export function sendresponse(res,status,content,payload){
    res.statusCode=status
    res.setHeader("Content-Type",content)
    res.end(payload)


}