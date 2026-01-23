// Usamos o Includes para procurar algum elemento no array

const profissoes = ["Programador", "Engenheiro", "Design", "Médico"];

const acharProfissao = profissoes.includes("Programador");
console.log(acharProfissao);

if (profissoes.includes("Programador")) {
  console.log("Sim, existe esse elemento na lista");
  console.log(`Posição do elemento: ${profissoes.indexOf("Programador")}`);
} else {
  console.log("Nao existe esse elemento na lista");
}
