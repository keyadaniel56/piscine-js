export function triangle(char, height) {
    if (!char || height <= 0) return '';

    let result = '';
    for (let i = 1; i <= height; i++){
        result += char.repeat(i);
        if (i < height) result += '\n';
    }
    return result;
}

console.log(triangle("*", 5));