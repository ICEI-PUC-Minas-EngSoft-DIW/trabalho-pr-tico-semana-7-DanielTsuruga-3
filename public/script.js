// Nome do usuário
let nome = prompt("Digite seu nome:");

// Renda mensal 
let renda = Number(prompt("Digite sua renda mensal:"));

while (isNaN(renda)) {
    renda = Number(prompt("Valor inválido! Digite um número para a renda:"));
}

// Quantidade de despesas
let qtdDespesas = Number(prompt("Quantas despesas deseja informar? (1 a 5)"));

while (isNaN(qtdDespesas)) {
    qtdDespesas = Number(prompt("Digite um número válido:"));
}

// Limite entre 1 e 5
if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}

// Lançamento das despesas
let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let despesa = Number(prompt(`Digite o valor da despesa ${i}:`));

    while (isNaN(despesa)) {
        despesa = Number(prompt(`Valor inválido! Digite a despesa ${i}:`));
    }

    totalDespesas += despesa;
}

// Análise do orçamento
let sobra = renda - totalDespesas;
let mensagem = "";

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= renda * 0.3) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
}

// Saída final
let resultado = 
"Nome: " + nome + "\n" +
"Renda: R$ " + renda.toFixed(2) + "\n" +
"Despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
"Sobra: R$ " + sobra.toFixed(2) + "\n" +
"Situação: " + mensagem;

// Mostrar na tela
alert(resultado);

// Mostrar no console
console.log("===== RESUMO DO ORÇAMENTO =====");
console.log(resultado);