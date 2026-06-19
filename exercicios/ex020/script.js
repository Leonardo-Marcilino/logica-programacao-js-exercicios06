/* Crie um array com 4 frutas. Faça as seguintes etapas: 1. adicione uma fruta no final 2. remova a última fruta 3. remova a primeira fruta 4. adicione uma fruta no início 5. mostre a quantidade de itens 6. verifique se "Abacate" está na lista */

let frutas = ["maçã", "banana", "uva", "laranja"];

frutas.push("morango");
frutas.pop();
frutas.shift();
frutas.unshift("Abacate");

console.log(frutas.length);
console.log(frutas.includes("Abacate"));