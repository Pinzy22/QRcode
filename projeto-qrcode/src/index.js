import prompt from "prompt";
import "dotenv/config";

import promptSchemaMain from "./prompts-schema/prompt-schema-main.js";

import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";
import calculateTax from "./services/tax/calculate.js";

async function main() {""
  prompt.start();

  prompt.get(promptSchemaMain, async (err, choose) => {
    if (err) console.log(err);

    if (choose.select === "1") await createQRCode();
if (choose.select === "2") await createPassword();
if (choose.select === "3") await calculateTax();
  });
}

main();

console.log(process.env.UPPERCASE);