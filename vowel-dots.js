export const vowels = /[aeiou]/gi

export function vowelDots(str) {
    return str.replace(vowels, '$&.')
}


// [aeiou] — matches any vowel
// g — replace all occurrences, not just the first
// i — case-insensitive, catches both A and a
// '$&.' — $& means "the matched character itself", so it inserts the vowel