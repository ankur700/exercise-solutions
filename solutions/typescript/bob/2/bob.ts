export function hey(message: string): string {
  let result: string = '';
  let message_no_space = message.trim();
  const isUpperCase = () => {return message_no_space ===             
                            String(message_no_space).toUpperCase()};
  const isQuestion = () => {return message_no_space.endsWith("?")};
  const hasLetters = () => {return /[A-Za-z]/.test(message_no_space)};
  const empty = () => {return message_no_space.length === 0};
  const hasNumbers = () => {return /\d/.test(message_no_space)};

  if(empty()){
    result = "Fine. Be that way!"
  }else if(isQuestion() && isUpperCase() && !hasNumbers()){
    result = "Calm down, I know what I'm doing!"
  }else if(isQuestion()){
    result = "Sure.";
  }else if(isUpperCase() && !isQuestion() && hasLetters() ){
    result = "Whoa, chill out!"
  }else if(hasNumbers() && !isQuestion()  ) {
    result = "Whatever."
  }else {
    result = "Whatever."
  }
  return result;
}
