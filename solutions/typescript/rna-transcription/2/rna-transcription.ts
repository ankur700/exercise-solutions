export const DNA: {[key: string]: string}  = {"G": "C", "C": "G", "T": "A", "A": "U"}

export function toRna(DNAStrand: string): string {
    return [...DNAStrand].reduce((output, letter) => {
      if(!(Object.keys(DNA).includes(letter))) throw new Error('Invalid input DNA.')
      output += DNA[letter];
      return output;
    }, '')
}


