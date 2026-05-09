export function chunk(arr, size) {
    let result = [];

    for (let i = 0; i < arr.length; i += size){
        let piece = [];

        for (let j = i; j < i + size && j < arr.length; j++){
            piece.push(arr[j]);
        }
        result.push(piece);
    }
    return result
}

