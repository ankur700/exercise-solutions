//
// This is only a SKELETON file for the 'RNA Transcription' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const toRna = (DNAStrand) => {
  let result = '';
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
            result += '';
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
      return '';
  }
};
