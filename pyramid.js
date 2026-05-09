export function pyramid(char, height) {
    if (!char || height <= 0) return '';

    const width = 2 * height - 1;
    let result = '';

    for (let i = 1; i <= height; i++) {
        const chars = 2 * i - 1;
        const spaces = (width - chars) / 2;
        result += ' '.repeat(spaces) + char.repeat(chars);
        if (i < height) result += '\n';
    }

    return result;
}