const btn = document.querySelector('#send');
const resultado = document.querySelector('.result');

btn.addEventListener('click',function(e){
    const palavras = document.querySelector('#res');
    const valor = palavras.value;

    //Impedir o envio do input de botão
    e.preventDefault();

    resultado.textContent = valor;
});