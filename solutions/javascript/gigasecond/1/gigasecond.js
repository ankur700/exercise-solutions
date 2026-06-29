//
// This is only a SKELETON file for the 'Gigasecond' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const gigasecond = (time) => {
  const timeCopy = new Date(time);
  const seconds = timeCopy.getSeconds() + 1000000000;
  const newDate = new Date(timeCopy.setSeconds(seconds));
  return newDate;
};
