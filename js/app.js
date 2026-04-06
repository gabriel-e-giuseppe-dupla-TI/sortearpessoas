// Pegando o Botão e Criando uma Função
document.querySelector('#btn-resultado').addEventListener('click', () => {
    
    let pessoaSorteada = parseInt(Math.random()*2)
    let totalMulher = 0;
    let totalHomem = 0;
    
    // Estrututra para Sortear 500 Pessoas
    for(let i = 0; i < 500; i++){
        let pessoaSorteada = parseInt(Math.random()*2)
        console.log(pessoaSorteada);
        
        // Verificando se é Homem ou Mulher
        if(pessoaSorteada === 0){
            totalMulher++;
        } else {
            totalHomem++;
        }
    }

    // Exibindo na Página
    document.querySelector('#totHomem').textContent = totalHomem;
    document.querySelector('#totMulher').textContent = totalMulher;

})