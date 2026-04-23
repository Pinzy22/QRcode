import chalk from "chalk";

const promptSchemaMain = [
  {
    name: "select",
    description: chalk.red.bold(
      "Escolha a ferramenta (1 - QRCODE | 2 - PASSWORD | 3 - TAXA)"
    ),
    pattern: /^[1-3]$/,
    message: chalk.red.italic("Digite apenas 1, 2 ou 3"),
    required: true,
  }
];

export default promptSchemaMain;
