export function flat(arr, depth = 1) {
    const result = [];
    for (const item of arr) {
        if (Array.isArray(item) && depth > 0) {
            const nested = flat(item, depth - 1);
            for (const el of nested) {
                result.push(el);
            }
        } else {
            result.push(item);
        }
    }
    return result;
}