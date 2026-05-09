export function split(str, sep) {
    let result = [];
    let current = "";

    // special case
    if (sep === "") {
        for (let i = 0; i < str.length; i++) {
            result.push(str[i]);
        }
        return result;
    }

    for (let i = 0; i < str.length; i++) {

        // check full separator
        if (str.slice(i, i + sep.length) === sep) {
            result.push(current);
            current = "";

            // skip separator length
            i += sep.length - 1;
        } else {
            current += str[i];
        }
    }

    result.push(current);

    return result;
}

export function join(arr, sep) {
    let result = "";

    for (let i = 0; i < arr.length; i++) {
        result += arr[i];

        if (i < arr.length - 1) {
            result += sep;
        }
    }

    return result;
}