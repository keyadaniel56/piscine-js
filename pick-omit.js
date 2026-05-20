export function pick(obj,arr){
    if(!obj|| typeof obj!=='object'){
        return {};
    }
    return arr.reduce((result,key)=>{
        if(key in obj){
            result[key]=obj[key];
        }
        return result;
    },{});
}


export function omit(obj,arr){
       if (!obj || typeof obj !== 'object'){
        return {};
       }
    return Object.keys(obj).reduce((result,key)=>{
        if(!arr.includes(key)){
            result[key]=obj[key];
        }
        return result;
    },{});
}