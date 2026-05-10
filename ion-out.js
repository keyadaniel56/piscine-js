export function ionOut(str) {
    const matches = str.match(/\w+(?=ion\b)/g) || []
    return matches.filter(w => w.endsWith('t'))
}