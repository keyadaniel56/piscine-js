export function slice(input, start = 0, end = input.length) {
    if (start < 0) start = input.length + start;
    if (end < 0) end = input.length + end;

    if (typeof input === "string") {
        let result = "";
        for (let i = start; i < end; i++) {
            result += input[i];
        }
        return result;
    }

    let result = [];
    for (let i = start; i < end; i++) {
        result.push(input[i]);
    }
    return result;
}