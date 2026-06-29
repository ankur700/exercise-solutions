// @ts-check

/**
 * Determine how many cards of a certain type there are in the deck
 *
 * @param {number[]} stack
 * @param {number} card
 *
 * @returns {number} number of cards of a single type there are in the deck
 */
export function cardTypeCheck(stack, card) {
  let counter = 0;
  // for(const item of stack){ item === card ? counter++ : null}
  stack.forEach(item => item === card ? counter++ : null)
  return counter;
}

/**
 * Determine how many cards are odd or even
 *
 * @param {number[]} stack
 * @param {boolean} type the type of value to check for - odd or even
 * @returns {number} number of cards that are either odd or even (depending on `type`)
 */
export function determineOddEvenCards(stack, type) {
  let evenCounter = 0 , oddCounter = 0;
  stack.forEach(item => {
   item % 2 === 0 ? evenCounter++ : oddCounter++;
  })
  if(type){
    return evenCounter;
  }else {
    return oddCounter;
  }
}
