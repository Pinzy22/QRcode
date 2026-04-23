import handle from "./handle.js"; // 👈 FALTAVA ISSO

export default async function createPassword() {
  console.log("password");

  const password = await handle();

  console.log("Senha gerada:");
  console.log(password);
}