type DNA = "G" | "C" | "T" | "A"
type RNA = "G" | "C" | "U" | "A"

export function toRna(DNAStrand: DNA | string): RNA | Error | string {
    let result: string | Error = '';
  if(DNAStrand.length > 1){
    for(let i =0; i < DNAStrand.length; i++){
        switch(DNAStrand[i]){
          case 'G':
            result += 'C';
            break;
          case 'C':
            result += 'G';
            break;
          case 'T':
            result += 'A';
            break;
          case 'A':
            result += 'U';
            break;
          default:
            throw new Error('Invalid input DNA.')
        }
    }
      return result;
  }
  
  switch(DNAStrand){
    case 'G':
      return 'C';
      break;
    case 'C':
      return 'G';
      break;
    case 'T':
      return 'A';
      break;
    case 'A':
      return 'U';
      break;
    default:
      throw new Error('Invalid input DNA.');
  }
}


