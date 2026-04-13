let valor = Number(prompt('Informe o valor da sua compra. (em R$)')) //Foi criado uma variável com o valor informado pelo usuário
while(isNaN(valor)){  //Enquanto o texto digitado pelo usuário não for um número válido ele irá repetir o alerta
   valor = Number(prompt("Resposta inválida! Digite o valor novamente: "));  
}
let valorDesconto = valor*0.02 //Foi calculado o valor do desconto/cashback (2% do total)
if(valor>=150){ //Verifica se o valor é maior ou igual do que 150 
    let valorTotal = valor*0.98 //calcula o valor total considerando o desconto de 2%
    alert(`O valor do desconto é de R$${valorDesconto} e o valor total é de R$${valorTotal}`)
}
else{
    alert(`O valor do cashback é de R$${valorDesconto} e o valor total é de R$${valor}`)
}