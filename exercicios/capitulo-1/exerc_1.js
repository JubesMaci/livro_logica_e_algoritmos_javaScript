/* (a) ELaborar um programa que leia um número.
 Calcule e informe os seus vizinhos, ou seja, o número anterior e posterior.*/

const num = Number(prompt("digite um número: "));
const anterior = num - 1;
const posterior = num + 1;

alert(
  `Seu número é: ${num}\n valor anterior: ${anterior}\n valor posterior: ${posterior} `
);
