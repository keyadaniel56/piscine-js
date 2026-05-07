function words(str) {
    return str.split(" ");
}

export function sentence(arr) {
    return arr.join(' ');
}

export function yell(str) {
    return str.toUpperCase();
}

export function whisper(str) {
    return `*${str.toLowerCase()}*`;
}

export function capitalize(str) {
    return `${str[0].toUpperCase()}${str.slice(1).toLowerCase()}`
}
