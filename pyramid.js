export function pyramid(char, height) {
    if (!char || height <= 0) return '';

    const charLen = char.length;
    const width = (2 * height - 1) * charLen;
    let result = '';

    for (let i = 1; i <= height; i++) {
        const chars = (2 * i - 1) * charLen;
        const spaces = (width - chars) / 2;
        result += ' '.repeat(spaces) + char.repeat(2 * i - 1);
        if (i < height) result += '\n';
    }

    return result;
}