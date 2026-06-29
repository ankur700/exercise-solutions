//
// This is only a SKELETON file for the 'Bob' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const hey = (message) => {

  function hasLetters(str){
   return /[A-Za-z]/.test(str);
  }

  function isUppercase(str){
    return str === str.toUpperCase();
  }

  function hasNumbers(str){
      return /[^0-9]/.test(str);
  }

  function isQuestion(str){
      return message[message.length - 1] === '?';
  }

  function hasWhiteSpaceEnd(str){
      return /\s/g.test(str);
  }
  
  function check(message) {
      if(hasLetters(message) 
         && isUppercase(message) 
         && isQuestion(message)){
        return "Calm down, I know what I'm doing!";
      }else if(hasLetters(message) 
               && isUppercase(message) 
               && !isQuestion(message)){
        return 'Whoa, chill out!';
      }else if(isQuestion(message) 
               || hasWhiteSpaceEnd(message[message.length - 1]) 
               && message[message.trim().length - 1] === '?'){
        return "Sure.";
      }else if(message === '' || message.trim() === ''){
        return 'Fine. Be that way!';
      }else if(!hasLetters(message) || hasNumbers(message)){
         return "Whatever.";
      }else {
        return "Whatever.";
      }
    }
  return check(message);
};
