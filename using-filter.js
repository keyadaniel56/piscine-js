function filterShortStateName(arr) {
  return arr.filter(state => state.length < 7);
}

function filterStartVowel(arr) {
  return arr.filter(state => /^[aeiou]/i.test(state));
}

function filter5Vowels(arr) {
  return arr.filter(state => {
    const vowels = state.match(/[aeiou]/gi);
    return vowels && vowels.length >= 5;
  });
}

function filter1DistinctVowel(arr) {
  return arr.filter(state => {
    const vowels = state.toLowerCase().match(/[aeiou]/g);
    if (!vowels) return false;
    const distinctVowels = [...new Set(vowels)];
    return distinctVowels.length === 1;
  });
}

function multiFilter(arr) {
  return arr.filter(obj => {
    const capitalLongEnough = obj.capital.length >= 8;
    const nameNotStartVowel = !/^[aeiou]/i.test(obj.name);
    const tagHasVowel = /[aeiou]/i.test(obj.tag);
    const regionNotSouth = obj.region !== 'South';
    
    return capitalLongEnough && nameNotStartVowel && tagHasVowel && regionNotSouth;
  });
}
