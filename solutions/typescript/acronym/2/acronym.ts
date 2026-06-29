export function parse(phrase: string): string {
  return phrase.split(/[ -]/g).reduce((output, word) => {
    if(/^[A-Z][A-Za-z]*$/.test(word)){
     const a= word.match(/[A-Z]/g);
      if(a){
        a.forEach((char) => output += char)
      }
    }else {
      output += word[0];
    }
    return output.trim().toUpperCase();
  }, '')
}
