//
// This is only a SKELETON file for the 'Resistor Color' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const colorCode = (arg) => {
    const array = arg.split(',');
    const colors = {
      'black': 0,
      'brown': 1,
      'red': 2,
      'orange': 3,
      'yellow': 4,
      'green': 5,
      'blue': 6,
      'violet': 7,
      'grey': 8,
      'white': 9
    }
  let result = 0;
  if(array.length > 1){
    console.log(array);
    array.forEach(item => {
      return result += colors[color];
    })
  }
   result = colors[array[0]];
  return result;
};

export const COLORS = [
      'black',
      'brown',
      'red',
      'orange',
      'yellow',
      'green',
      'blue',
      'violet',
      'grey',
      'white'
    ];
