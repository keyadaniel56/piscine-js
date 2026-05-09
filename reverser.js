export function reverse(input) {
    let result = typeof input === "string" ? "" : [];
    for (let i = input.length - 1; i >= 0; i--){
        if (typeof input === "string") {
            result+=input[i]
        } else {
            result.push(input[i])
        }
    }
    return result
}


console.log(reverse([1, 2, 3, 4]))
console.log(reverse("hello world"))