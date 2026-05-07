export function sign(num) {
    return num > 0 ? 1 : num < 0 ? -1 : 0;
}

export function sameSign(a, b) {
    return sign(a) === sign(b);
}
