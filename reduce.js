function fold(arr, fn, acc) {
  let accumulator = acc;
  for (let i = 0; i < arr.length; i++) {
    accumulator = fn(accumulator, arr[i]);
  }
  return accumulator;
}

function foldRight(arr, fn, acc) {
  let accumulator = acc;
  for (let i = arr.length - 1; i >= 0; i--) {
    accumulator = fn(accumulator, arr[i]);
  }
  return accumulator;
}

function reduce(arr, fn) {
  if (arr.length < 1) {
    throw new Error('Reduce of empty array with no initial value');
  }
  let accumulator = arr[0];
  for (let i = 1; i < arr.length; i++) {
    accumulator = fn(accumulator, arr[i]);
  }
  return accumulator;
}

function reduceRight(arr, fn) {
  if (arr.length < 1) {
    throw new Error('Reduce of empty array with no initial value');
  }
  let accumulator = arr[arr.length - 1];
  for (let i = arr.length - 2; i >= 0; i--) {
    accumulator = fn(accumulator, arr[i]);
  }
  return accumulator;
}
