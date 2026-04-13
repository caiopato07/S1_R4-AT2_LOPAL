let altura = Number(prompt("Informe sua altura (em metros):"));
while(isNaN(altura)){
    altura = Number(prompt("Resposta inválida! Informe sua altura novamente:"));
}
if(altura>=1.4){
    alert("Pode entrar no brinquedo.");
}
else{
    alert("Senha incorreta.");
}