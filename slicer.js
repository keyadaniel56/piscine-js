export function slice(arr, start = 0, end = arr.length) {
    let result = [];

    if (start < 0) {
        start = arr.length + start;
    }

    if (end < 0) {
        end = arr.length + end;
    }

    for (let i = start; i < end; i++){
        result.push(arr[i])
    }
    return result
}

console.log(slice(["hello", "world", "me"], 1,-1));