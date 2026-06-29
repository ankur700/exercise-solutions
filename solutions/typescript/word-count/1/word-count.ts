
export function count(phrase: string) {
let result = new Map<string, number>();
    let splittedWords: string[];

  // remove punctuations & special characters
    let normalPhrase = phrase.replace(/[^\w\d ?']+/g, " ");
    if(normalPhrase.includes(',')){
      splittedWords = normalPhrase.split(',')
    }else {
      splittedWords = normalPhrase.split(' ')
    }

    function removeapos(s: string) {
      let array = [...s];

      if((array[0] || array[array.length -1] === "'") ||  
         (array[0] && array[array.length -1] === "'")){
          array[0] && array[array.length -1] === "'" ?
          array.shift() && array.pop() :
          array[0] === "'" ? 
          array.shift() : 
          array[array.length -1] === "'" ?
          array.pop():
          null ;
        return [...array].join('');
      }
      return s;
    }

    // remove empty strings from array
    splittedWords = splittedWords.filter((w) => w !== '');

    splittedWords.forEach((word) => {
      // remove apostrophe make word lowercase and trim whitespace
      let lowerCaseWord = removeapos(word).toLowerCase().trim();
      
      if(result.size < 1){
        result.set(lowerCaseWord, 1)
      }else if(!result.has(lowerCaseWord) && lowerCaseWord !== ""){
        result.set(lowerCaseWord, 1)
      }else if(result.has(lowerCaseWord) ){
        let value = result.get(lowerCaseWord);
        console.log(value)
        if(value){
          result.set(lowerCaseWord, value + 1)
        }
      }
      return;
  })
  return result;
}