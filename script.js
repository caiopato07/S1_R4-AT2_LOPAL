let altura = Number(prompt("Informe sua altura (em metros):")); //Criação da variável da altura informada pelo usuário
while(isNaN(altura)){ //Enquanto o texto digitado pelo usuário não for um número válido ele irá repetir o alerta
    altura = Number(prompt("Resposta inválida! Informe sua altura novamente:")); 
}
if(altura>=1.4){ //Verifica se a altura é maior que 1,4 metros
    alert("Pode entrar no brinquedo.");
}
else{
    alert("Senha incorreta.");
}