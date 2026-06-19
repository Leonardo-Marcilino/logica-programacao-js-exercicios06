/* Crie um array com 4 convidados para uma festa. Remova o último convidado com pop(). Depois verifique se uma pessoa específica ainda está na lista usando includes() */

let convidados = ["Lucas", "Beatriz", "Rafael", "Camila"];

convidados.pop();

console.log(convidados.includes("Lucas"));