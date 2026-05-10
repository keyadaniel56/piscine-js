export function sameAmount(str, reg1, reg2) { 
    const count1 = (str.match(reg1) || []).length;
    const count2 = (str.match(reg2) || []).length;
    return count1 === count2;
}

console.log(sameAmount("abc123abc", /a/g, /1/g));
// Output: false

console.log(sameAmount("xoxo", /x/g, /o/g));
// Output: true
