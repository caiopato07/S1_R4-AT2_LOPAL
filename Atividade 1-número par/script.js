let num = Number(prompt('Digite um número:')); //Cria varíavel do número digitado pelo usuário
while(isNaN(num)){ //Enquanto o texto digitado pelo usuário não for um número válido ele irá repetir o alerta
   num = Number(prompt("Resposta inválida! Digite o número novamente: "));  //Muda a variável
}
if (num%2==0){//Verifica se o resto da divisão por 2 é 0 (se for verdade o número é par)
    alert('O número digitado é par'); //Avisa o usuário se o número é par (se o resto é 0)
}else{
    alert('O número digitado é ímpar') //Avisa o usuário se o número é ímpar (se o resto é 1)
}
