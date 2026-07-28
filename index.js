let saldototal = document.querySelector('.saldototal')
let quantidade = 0

function adicionar() {
    quantidade += parseFloat(prompt("Quantos reais você deseja depositar ?"))
    saldototal.innerHTML = quantidade
}

function remover() {
    quantidade -= parseFloat(prompt("Quantos reais você deseja retirar ?"))
    saldototal.innerHTML = quantidade
}