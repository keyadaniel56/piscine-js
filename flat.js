export function flat(arr) {
    const stack = [...arr];
    const result = [];
    
    while (stack.length > 0) {
        const item = stack.shift();
        if (Array.isArray(item)) {
            stack.unshift(...item);
        } else {
            result.push(item);
        }
    }
    
    return result;
}
console.log(flat([1, [2, [3, [4]]]]));