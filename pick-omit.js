export function pick(obj, arr) {
    if (!obj || typeof obj !== 'object') return {};
    
    // If a single string is passed, turn it into an array
    const keys = Array.isArray(arr) ? arr : [arr];
    
    return keys.reduce((result, key) => {
        if (Object.hasOwn(obj, key)) {
            result[key] = obj[key];
        }
        return result;
    }, {});
}

export function omit(obj, arr) {
    if (!obj || typeof obj !== 'object') return {};
    
    // If a single string is passed, turn it into an array
    const keys = Array.isArray(arr) ? arr : [arr];
    
    return Object.keys(obj).reduce((result, key) => {
        if (!keys.includes(key)) {
            result[key] = obj[key];
        }
        return result;
    }, {});
}

