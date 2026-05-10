export function sameAmount(str, reg1, reg2) {
    const g1 = new RegExp(reg1.source, 'g')
    const g2 = new RegExp(reg2.source, 'g')
    const count1 = (str.match(g1) || []).length
    const count2 = (str.match(g2) || []).length
    return count1 === count2
}