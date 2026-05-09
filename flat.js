export function flat(arr) {
    const result = [];
    for (const item of arr) {
        if (Array.isArray(item)) {
            for (const el of item) {
                result.push(el);
            }
        } else {
            result.push(item);
        }
    }
    return result;
}