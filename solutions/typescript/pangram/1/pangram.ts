const PANGRAM = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
export function isPangram(phrase:string): boolean {
  let array = phrase.trim().toLowerCase().split('').filter((w) => w !== ' ');
  let newArray: boolean[] = [];
  PANGRAM.forEach((char) => newArray.push(array.includes(char)))
  return !newArray.includes(false)
}
