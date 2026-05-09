export function split(str, sep) {
    let result = [];
    let current = "";

    for (let i = 0; i < str.length; i++){
        if (str[i] == sep) {
            result.push(current);
            current = "";
        } else {
            current += str[i];
        }
    }
    result.push(current);
    return result;
}


export function join(str, sep) {
    let result = "";

    for (let i = 0; i < str.length; i++){
        result += str[i]
        if (i < str.length - 1) {
            result+=sep
        }
    }
    return result
}
