function pronoun(sentence) {
  const pronouns = new Set(['i', 'you', 'he', 'she', 'it', 'they', 'we']);
  const words = sentence.toLowerCase().match(/[a-z']+/g) || [];
  const result = {};

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (!pronouns.has(word)) continue;

    if (!result[word]) {
      result[word] = { word: [], count: 0 };
    }
    result[word].count++;

    const next = words[i + 1];
    if (next && !pronouns.has(next)) {
      result[word].word.push(next);
    }
  }

  return result;
}