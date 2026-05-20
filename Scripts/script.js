const titulo = document.querySelector('#titulo');
const botao = document.querySelector ('#btn-mudar');

// # -> id
// . -> classe
botao.addEventListener('click', () => {
    titulo.innerText = "DOM Manipulado com sucesso!";
    titulo.style.color = "purple";
    document.body.style.backgroundColor = "#f0f0f0";
});

window.addEventListener('keydown', () => {
    console.log("Você apertou a tecla  " +  event.key);

});

//Atividade Prática
const caixa = document.querySelector('#caixa-magica');
let tamanhoAtual = 300;

window.addEventListener('keydown', (event) => {
  console.log("Você apertou a tecla " + event.key);

  caixa.innerText = event.key;

  if (event.key.toLowerCase() === 'r') {
    caixa.style.backgroundColor = 'red';
  }

  else if (event.key.toLowerCase() === 'b') {
    caixa.style.backgroundColor = 'blue';
  }

  else if (event.key.toLowerCase() === 'g') {
    caixa.style.backgroundColor = 'green';
  }

 else if (event.key === 'Enter') {
    tamanhoAtual += 20; 
    caixa.style.width = tamanhoAtual + 'px';
    caixa.style.height = tamanhoAtual + 'px';
  } 

 else if( event.key === '0'){
    tamanhoAtual -= 20; 
    caixa.style.width = tamanhoAtual + 'px';
    caixa.style.height = tamanhoAtual + 'px';
 }

  else if (event.key === 'Backspace') {
    caixa.innerHTML = '';
  }

});