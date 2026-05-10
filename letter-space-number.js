export function letterSpaceNumber(str) {
    return str.match(/[a-zA-Z] \d(?![a-zA-Z])/g) || [];
}