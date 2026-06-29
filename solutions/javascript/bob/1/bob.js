//
// This is only a SKELETON file for the 'Bob' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const hey = (message) => {
  function check(message) {
      if(/[A-Za-z]/.test(message) && message === message.toUpperCase() && message[message.length - 1] === '?'){
            return "Calm down, I know what I'm doing!";
      }else if(/[A-Za-z]/.test(message) && message === message.toUpperCase() && message[message.length - 1] !== '?'){
            return 'Whoa, chill out!';
  
      }else if(message[message.length - 1] === '?' || /\s/g.test(message[message.length - 1]) && message[message.trim().length - 1] === '?'  ){
        return "Sure.";
      }else if(message === '' || message.trim() === ''){
        return 'Fine. Be that way!';
      }else if(!/[A-Za-z]/.test(message) || /[^0-9]/.test(message)){
         return "Whatever.";
      }else {
        return "Whatever.";
      }
    }
  console.log(message[message.trim().length - 1]);
  return check(message);
};
