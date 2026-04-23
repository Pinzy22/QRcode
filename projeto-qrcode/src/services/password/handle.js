import permittedCharacters from "./utils/permitted-characters.js";

export default async function handle() {
  let password = "";

  const passwordLength = Number(process.env.PASSWORD_LENGTH) || 8;
  const characters = permittedCharacters();

  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * characters.length);
    password += characters[index];
  }

  return password; // ✅ agora sim
}
