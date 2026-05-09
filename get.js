export function get(src, path) {
    const keys = path.split('.');
    let current = src;
    for (const key of keys) {
        if (current === null || current === undefined) return undefined;
        current = current[key];
    }
    return current;
}

const src = { nested: { key: "peekaboo" } };
const path = "nested.key";

console.log(get(src, path));