/* Crie um array com 3 séries. Adicione mais 2 com push(), remova a primeira com shift() e mostre quantos elementos ficaram usando length */

let series = ["Friends", "Stranger Things", "Dark"];

series.push("Breaking Bad", "The Office");
series.shift();

console.log(series.length);