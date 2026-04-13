let num = Number(prompt('Digite um número:')); 
while(isNaN(num)){ 
   num = Number(prompt("Resposta inválida! Digite o número novamente: "));  
}
if (num%2==0){
    alert('O número digitado é par'); 
}else{
    alert('O número digitado é ímpar'); 
}