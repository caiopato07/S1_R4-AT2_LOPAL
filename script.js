let senha1 = prompt("Cadastre uma senha:"); //Cria uma variável da senha informada pelo usuário
let senha2 = prompt("Digite a senha novamente:") //Cria novamente uma variável da senha informada pelo usuário
if(senha1==senha2){ //Verifica se as senhas são iguais
    alert("Acesso permitido."); 
}
else{
    alert("Senha incorreta.");
}