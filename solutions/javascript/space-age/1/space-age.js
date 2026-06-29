//
// This is only a SKELETON file for the 'Space Age' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const age = (planet, seconds) => {
  let totalSec = 31557600;
  
  switch(planet){
    case 'mercury' :
      return Number((seconds/totalSec/0.2408467).toFixed(2));
      break;
    case 'venus' :
      return Number((seconds/totalSec/0.61519726).toFixed(2));
      break;
    case 'mars' :
      return Number((seconds/totalSec/1.8808158).toFixed(2));
      break;
    case 'jupiter':
      return Number((seconds/totalSec/11.862615).toFixed(2));
      break;
    case 'saturn':
      return Number((seconds/totalSec/29.447498).toFixed(2));
      break;
    case 'uranus':
      return Number((seconds/totalSec/84.016846).toFixed(2));
      break;
    case 'neptune':
      return Number((seconds/totalSec/164.79132).toFixed(2));
      default :
      return Number((seconds / 31557600).toFixed(2)) ;
  }

};
