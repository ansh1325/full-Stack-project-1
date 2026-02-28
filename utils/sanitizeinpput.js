import sanitizeHtml from "sanitize-html"
export function sanitize(data){
    const sanitized_data={}
    for(const [key,value] of Object.entries(data)){
        if(typeof value==='string'){
            sanitized_data[key]=sanitizeHtml(value,{allowedAttributes:{},allowedTags:['b']})

        }else{
            sanitized_data[key]=value
        }
    }
    return sanitized_data
}