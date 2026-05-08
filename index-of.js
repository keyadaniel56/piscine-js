export function indexOf(arr, target, start = 0) {
    for (let i = start; i < arr.length; i++){
        if (arr[i] == target) {
            return i
        }
    }
    return -1
}

export function lastIndexOf(arr, target, start = arr.length - 1) {
    for (let i = start; i >= 0; i--){
        if (arr[i] == target) {
            return i
        }
    }
    return -1
}


export function includes(arr, target, start = 0) {
    for (let i = start; i < arr.length; i++){
        if (arr[i] == target) {
            return true
        }
    }
    return false
}
console.log(indexOf(["hello", "world"], "world"))
console.log(lastIndexOf(["Dodo", "Tiger", "Penguin", "Dodo"], "Dodo"))
console.log(includes([1, 2, 3],0))
