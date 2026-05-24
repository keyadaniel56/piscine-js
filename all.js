export function all(obj) {
  const entries = Object.entries(obj);

  return Promise.all(
    entries.map(([key, value]) => Promise.resolve(value).then(resolved => [key, resolved]))
  ).then(Object.fromEntries);
}