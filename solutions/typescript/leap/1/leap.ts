export function isLeap(year: number):boolean {
  // Logic
  let evenly_divisible_by_4 = year % 4 === 0 ? true : false;
  let evenly_divisible_by_100 = year % 100 === 0 ? true : false;
  let evenly_divisible_by_400 = year % 400 === 0 ? true : false;
  if(evenly_divisible_by_4){
    if(evenly_divisible_by_100 && evenly_divisible_by_400){
     return true
    }else if(!evenly_divisible_by_100){
      return true
    } else {
      return false
    }
  }
  return false;
}
