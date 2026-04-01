import chalk from "chalk";

const promptQRCode = [
  {
    name: "link",
    description: chalk.yellow("Digite o link para gerar o qrCODE"),
  },
  {
    name: "type",
    description: chalk.yellow(
      "Escolha o tipo de QRcode (1-NOMAL OU (2-TERMINAL"
    ),
    patter: /^[1-2]+$/,
    message: chalk.red.italic("Escolha apenas enter 1 e 2"),
    required: true
  }
];


export default promptQRCode