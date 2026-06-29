//
// This is only a SKELETON file for the 'Bob' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

const answers = ["Whatever.", "Sure.", "Whoa, chill out!", "Calm down, I know what I'm doing!"];
export const hey = (message) => {
  const speech = message.trim()
  if (speech == "") return "Fine. Be that way!"
  const isQuestion = speech.endsWith("?") ? 1: 0
  const isShout = /[A-Z]+/.test(speech) && speech == speech.toUpperCase() ? 2 : 0
  return answers[isQuestion + isShout]
}