let valor = Number(prompt('Informe o valor da sua compra. (em R$)'))
while(isNaN(valor)){ 
   valor = Number(prompt("Resposta inválida! Digite o valor novamente: "));  
}
let valorDesconto = valor*0.02
if(valor>=150){
    let valorTotal = valor*0.98
    prompt(`O valor do desconto é de R$${valorDesconto} e o valor total é de R$${valorTotal}`)
}
else{
    prompt(`O valor do cashback é de R$${valorDesconto} e o valor total é de R$${valor}`)
}