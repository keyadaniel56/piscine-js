export function round(n) {
    const floored = floor(n);
    if (n - floored >= 0.5) {
        return floored + 1;
    }
    return floored;
}

export function ceil(n) {
    const floored = floor(n);
    if (n === floored) {
        return n;
    }
    return floored + 1;
}

export function floor(n) {
    const truncated = trunc(n);
    if (n < 0 && n !== truncated) {
        return truncated - 1;
    }
    return truncated;
}

export function trunc(n) {
    if (n < 0) {
        return -trunc(-n);
    }
    let result = 0;
    while (result + 1 <= n) {
        result++;
    }
    return result;
}