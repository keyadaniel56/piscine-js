export function all(obj) {
  return new Promise((resolve, reject) => {
    const keys = Object.keys(obj);
    const values = Object.values(obj);
    const results = new Array(keys.length);
    let remaining = keys.length;

    if (remaining === 0) return resolve({});

    values.forEach((value, i) => {
      Promise.resolve(value).then(resolved => {
        results[i] = resolved;
        remaining--;
        if (remaining === 0) {
          resolve(Object.fromEntries(keys.map((key, j) => [key, results[j]])));
        }
      }).catch(reject);
    });
  });
}