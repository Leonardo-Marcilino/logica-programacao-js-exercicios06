/* Crie um array com 4 meios de transporte. Remova o primeiro com shift() e depois adicione outro no início com unshift() */

let transportes = ["carro", "bicicleta", "moto", "avião"];

transportes.shift();
transportes.unshift("ônibus");

console.log(transportes);