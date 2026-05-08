export function multiply(a,b){
    return b==0?0: b<0?-multiply(a,-b):a+multiply(a,b-1);
}


export  function divide(a,b){
    return b==0?Infinity:a<0? -divide(-a,b):b<0?-divide(a,-b):a<b?0:1+divide(a-b,b);
}


export function modulo(a,b){
    if (b===0)return NaN;

    let positiveB=b<0?-b:b;

    
    return a < positiveB ? a : modulo(a - positiveB, positiveB);
}
console.log(multiply(-4,-3))
console.log(modulo(10, 3)); 