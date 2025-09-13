/* (c) Elaborar um programa para uma loja o qual leia o preço de um produto e iforme as opções de pagamento da loja.
Objetivo calcular e informar o valor para pagamento à vista com 10% de desconto e o valor em 3x
*/

const produto = Number(prompt("Digite o valor do produto: "));
const aVista = produto - produto * 0.1;
const parcelado = produto / 3;

alert(
  `Preço R$ ${produto}\n À vista com 10% de desconto R$ ${aVista.toFixed(
    2
  )}\n Parcelado em 3x R$ ${parcelado.toFixed(2)}`
);
