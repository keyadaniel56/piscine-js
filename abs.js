export function isPositive(num) {
    return num > 0;
}

export function abs(num) {
    return isPositive(num) ? num : num === 0 ? 0 : -num;
}

