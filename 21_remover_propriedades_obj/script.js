const alt = 1.61;
const celular = "Poco C75";

let array = [alt, celular];
const pessoa = {
  nome: "Luan",
  idade: 21,
  altura:array[0],
  celular: celular,
  forca: 900,
};
console.log(pessoa);

console.log(pessoa.nome);

//Removendo uma propriedade em um objeto
delete pessoa.nome;
delete pessoa.forca;

console.log(pessoa);
