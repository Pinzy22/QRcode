//extract method
export default function permittedCharacters() {
  let characters = [];

  if (process.env.UPPERCASE === "true") {
    characters.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  }

  if (process.env.LOWERCASE === "true") {
    characters.push(..."abcdefghijklmnopqrstuvwxyz");
  }

  if (process.env.NUMBERS === "true") {
    characters.push(..."0123456789");
  }

  if (process.env.SYMBOLS === "true") {
    characters.push(..."!@#$%^&*");
  }

  return characters;
}
