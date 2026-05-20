export function filterValues(obj, arr){
    let result={};

    for(let key in obj){
        if(Object.hasOwn(obj,key)){
            if (arr(obj[key])){
                result[key]=obj[key]
            }
        }
    }
    return result;
}


export function mapValues(obj, callBack){
    if (!obj || typeof obj !=='object') return {};

    let result={};

    for(let key in obj){
        if(Object.hasOwn(obj,key)){
               result[key] = callBack(obj[key]);
        }
    }
    return result;
}


export function reduceValues(obj, callBack, initialValue=0){
    if (!obj || typeof obj!=='object') return initialValue

    let acc = initialValue;

    for(let key in obj){
        if (Object.hasOwn(obj, key)){
            acc=callBack(acc,obj[key]);
        }
    }
    return acc;

}

