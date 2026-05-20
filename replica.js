function replica(target, ...sources) {
  for (const source of sources) {
    for (const [key, value] of Object.entries(source)) {
      if (value instanceof RegExp || typeof value === 'function') {
        target[key] = value;
      } else if (Array.isArray(value)) {
        target[key] = value.map(item =>
          item !== null && typeof item === 'object'
            ? replica(Array.isArray(item) ? [] : {}, item)
            : item
        );
      } else if (value !== null && typeof value === 'object') {
        if (target[key] === null || typeof target[key] !== 'object' || Array.isArray(target[key])) {
          target[key] = {};
        }
        replica(target[key], value);
      } else {
        target[key] = value;
      }
    }
  }
  return target;
}