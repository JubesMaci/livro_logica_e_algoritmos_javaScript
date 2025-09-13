/*(b[d]) Elaborar um programa que leia 2 notas de um aluno em uma diciplina.Calcule e retorne a média das notas*/

const disciplina = prompt(
  "Digite a disciplina que deseja calcular a sua média:"
);
const valor1 = Number(prompt("Digite o valor da sua primeira nota:"));
const valor2 = Number(prompt("Digite o valor da sua segunda nota:"));
const media = (valor1 + valor1) / 2;

alert(`A sua méida na disciplina ${disciplina} foi ${media.toFixed(2)} `);
