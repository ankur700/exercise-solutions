export function format(name: string, number: number): string {
  let givenNumber = number.toString();
  let lastNumber = givenNumber[givenNumber.length - 1];
  let ordinalNumber = '';
    switch(lastNumber) {
      case '1':
        ordinalNumber = givenNumber !=='11' ? 'st' : 'th';
        break;
      case '2':
        ordinalNumber = givenNumber !== '12' && givenNumber !== '112' ? 'nd' : 'th';
        break;
      case '3':
        ordinalNumber = givenNumber !== '13' ? 'rd' : 'th';
        break;
      default:
        ordinalNumber = 'th';
        break;
    } 
  
  const sentence = name + ", you are the " + givenNumber + ordinalNumber + " customer we serve today. Thank you!";

  return sentence;
}
