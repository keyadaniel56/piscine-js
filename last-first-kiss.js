function first(arg) {
    return arg[0];
}

function last(arg) {
    return arg[arg.length - 1];
}

function kiss(ele) {
    let first = ele[ele.length - 1];
    let last = ele[0]
    
    return [first, last];
}

