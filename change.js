function get(key) {
    return globalThis.sourceObject[key];
}

function set(key, value) {
    globalThis.sourceObject[key] = value;
    return value;
}