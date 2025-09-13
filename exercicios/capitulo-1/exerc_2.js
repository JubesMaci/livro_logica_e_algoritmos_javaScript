/*(b) Elaborar um programa para uma pizzaria, que leia o valor total de uma conta
 quantidade de clientes que vão pagá-la. Calcular e informar o valor a ser pago por cliente.*/

const valorConta = Number(
  prompt("Hora de pagar a pizza, digite o valor total da conta:")
);
const clientes = Number(
  prompt("Digite em quantas pessoas será dividido o valor da conta:")
);
const valorPorCliente = valorConta / clientes;

alert(
  `A conta será dividida em ${clientes}\n e cada um deverá pagar R$ ${valorPorCliente}`
);
