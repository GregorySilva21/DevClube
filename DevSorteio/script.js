function sortearNumero() {

    const min = Math.ceil(document.querySelector('.input-min').value);
    const max = Math.floor(document.querySelector('.input-max').value);

    const result = Math.floor(Math.random() * (max - min + 1)) + min;

    alert(`O número sorteado é: ${result}`);
}



//1° forma
//const numeroSorteado = Math.floor(Math.random() * (30 - 20 + 1)) + 20;
//console.log(numeroSorteado);



//2° forma
//function sortearNumero() {
//  const min = parseInt(document.querySelector('.input-min').value);
//  const max = parseInt(document.querySelector('.input-max').value);
//  const numeroSorteado = Math.floor(Math.random() * (max - min + 1)) + min;
//  console.log(numeroSorteado);
//}


//3° forma
//function sortearNumero(min, max) {
//  return Math.floor(Math.random() * (max - min + 1)) + min;
//}

// Usando a função para sortear de 20 a 30
//let sorteio = sortearNumero(20, 30);
//console.log(sorteio);