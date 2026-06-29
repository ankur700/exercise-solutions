export function hey(message: string): string {
  let result: string = '';
  function isUpperCase (input:string) {  
    return input === String(input).toUpperCase()
  }
  let message_no_space = message.trim();
  let last_letter = message_no_space[message_no_space.length - 1]
  if(message_no_space == ""){
    result = "Fine. Be that way!"
  }else if(isUpperCase(message_no_space) && last_letter === "?" && !/\d/.test(message_no_space)){
    result = "Calm down, I know what I'm doing!"
  }else if(last_letter === "?"){
    result = "Sure.";
  }else if(isUpperCase(message_no_space) && last_letter !== "?" && isUpperCase(message_no_space) && /[a-zA-Z]/.test(message_no_space) ){
    result = "Whoa, chill out!"
  }else if(/\d/.test(message_no_space) && last_letter !== "?"  ) {
    result = "Whatever."
  }else {
    result = "Whatever."
  }
  return result;
}
