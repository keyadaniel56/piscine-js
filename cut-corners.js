export function trunc(n) {
    if (n < 0) return -trunc(-n);
    let result = 0;
    let step = 1;
    while (step * 2 <= n) step *= 2;
    while (step >= 1) {
        while (result + step <= n) result += step;
        step /= 2;
    }
    return result;
}

export function floor(n) {
    const t = trunc(n);
    if (n < 0 && n !== t) return t - 1;
    return t;
}

export function ceil(n) {
    const t = trunc(n);
    if (n === t) return n;
    if (n > 0) return t + 1;
    return t;
}

export function round(n) {
    const f = floor(n);
    if (n - f >= 0.5) return f + 1;
    return f;
}