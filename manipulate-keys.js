export function filterKeys(obj, callBack){
    if (!obj || typeof obj!=='object')return {};

    let result ={};

    for (let key in obj){
        if (Object.hasOwn(obj,key)){
            if(callBack(key)){
                result[key]=obj[key];
            }
        }
    }
    return result;
}

export function mapKeys(obj, callBack){
    if(!obj || typeof obj!=='object') return {};

    let result ={};

    for (let key in obj){
        if(Object.hasOwn(obj,key)){
            let newKey=callBack(key);

            result[newKey]=obj[key];
        }
    }
    return result;
}



export function reduceKeys(obj, callBack, initialValue){
    if(!obj || typeof obj!=='object') return initialValue;

    const keys=Object.keys(obj);
    if(keys.length===0) return initialValue;

    let acc = initialValue !==undefined ? initialValue : keys[0];

    let startIndex=initialValue !==undefined ? 0:1;

    for (let i=startIndex;i<keys.length;i++){
        acc=callBack(acc,keys[i]);
    }
    return acc;
}

const nutrients = { carbohydrates: 12, protein: 20, fat: 5 };

console.log(reduceKeys(nutrients, (acc, cr) => acc.concat(", ", cr)));
// Output: "carbohydrates, protein, fat"
