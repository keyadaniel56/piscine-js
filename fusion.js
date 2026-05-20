export function isObject(val){
    return val != null && typeof val === 'object' && !Array.isArray(val);
}

export function fusion(...sources){
    return sources.reduce((result, current) => {
        if (!isObject(current)) return result;
        
        const allKeys = new Set([...Object.keys(result), ...Object.keys(current)]);

        allKeys.forEach(key => {
            if (key in result && key in current) {
                const val1 = result[key];
                const val2 = current[key];

                if (Array.isArray(val1) && Array.isArray(val2)){
                    result[key] = val1.concat(val2);
                }
                else if (typeof val1 === 'string' && typeof val2 === 'string'){
                    result[key] = `${val1} ${val2}`;
                }
                else if (typeof val1 === 'number' && typeof val2 === 'number'){
                    result[key] = val1 + val2;
                }
                else if (isObject(val1) && isObject(val2)){
                    result[key] = fusion(val1, val2);
                }
                else {
                    result[key] = val2;
                }
            } 
            else if (key in current) {
                result[key] = current[key];
            }
        });

        return result; 
    }, {});
}
