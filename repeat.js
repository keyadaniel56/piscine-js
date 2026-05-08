export function repeat(str, count){
  return count<=0?"":str + repeat(str,count-1);

}

console.log(repeat("hello",3))