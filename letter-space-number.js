export function letterSpaceNumber(str) {
    return str.match(/[a-zA-Z] \d(?!\d)(?![a-zA-Z])/g) || [];
}