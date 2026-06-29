// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
    switch(name){
      case 'Pure Strawberry Joy':
        return 0.5;
        break;
      case 'Energizer':
        return 1.5;
        break;
        case 'Green Garden':
        return 1.5;
        break;
      case 'Tropical Island':
        return 3;
        break;
      case 'All or Nothing':
        return 5;
        break;
      default:
        return 2.5;
    }
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let i = 0;
  let totalWedges = 0;
  let wedgesCut = 0;
  
    while (wedgesCut < wedgesNeeded && i < limes.length) {
      switch (limes[i]) {
        case 'small':
          totalWedges = 6;
          break;
        case 'medium':
          totalWedges = 8;
          break;
        case 'large':
          totalWedges = 10;
          break;
      }
      i++;
    wedgesCut += totalWedges;
    }
  return i;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  let time = 0;
  let timeConsumed = 0;
  let i =0;

   while(timeConsumed < timeLeft && i < orders.length){
      switch(orders[i]){
        case 'Pure Strawberry Joy':
        time = 0.5;
        break;
      case 'Energizer':
        time = 1.5;
        break;
        case 'Green Garden':
        time = 1.5;
        break;
      case 'Tropical Island':
        time = 3;
        break;
      case 'All or Nothing':
        time = 5;
        break;
      default:
        time = 2.5;
      }
      i++;
     timeConsumed += time;
    }
  orders.splice(0, i);
  return orders;
}
