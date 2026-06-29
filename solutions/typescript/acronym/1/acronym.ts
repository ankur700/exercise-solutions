export function parse(phrase: string): string {
  return phrase.split(/[ -]/g).reduce((output, word) => {
    if(/^[A-Z][A-Za-z]*$/.test(word)){
      output += word[0];
      for (let i=1; i < word.length; i++) {
        if(/[A-Z]/.test(word[i]) ){
          output += word[i]
        }
      }
    }else {
      output += word[0];
    }
    return output.trim().toUpperCase();
  }, '')
}
