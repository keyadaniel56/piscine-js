function deepCopy(input) {
  if (Array.isArray(input)) {
    return input.map(item => deepCopy(item));
  }
  if (input instanceof RegExp || typeof input === 'function') {
    return input;
  }
  if (input !== null && typeof input === 'object') {
    return Object.fromEntries(
      Object.entries(input).map(([k, v]) => [k, deepCopy(v)])
    );
  }
  return input;
}