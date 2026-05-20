
console.log(invert({ a: "x", b: "y", c: "z" }))


export function invert(obj){
    const result={};
    for (const[key,value] of Object.entries(obj)){
        result[value]=key
    }
    return result
}