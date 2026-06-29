// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {

  const a = String(array1).replaceAll(',', '');
  const b = String(array2).replaceAll(',', '')
  const result = [Number(a), Number(b)];
  return result.reduce((s,p) => s + p , 0);
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean}  whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  const reversedValue = () => {
    const array = [];
    for(const char of String(value)){
      array.push(char);
    }
    return Number(
      array
      .reverse()
      .join('')
    );
  }
  return value === reversedValue();
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  if(!input){
    return 'Required field'
  }else if(!Number(input)){
    return "Must be a number besides 0";
  }
  return '';
  
}
