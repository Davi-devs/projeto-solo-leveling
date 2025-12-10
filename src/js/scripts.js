const botoes = document.querySelectorAll(".sombras");
const personagens = document.querySelectorAll(".container");

botoes.forEach((botoes, indice) => {
    botoes.addEventListener("click", () => {

        const botaoSelecionado = document.querySelector('.sombras.ativa');
        botaoSelecionado.classList.remove('.ativa');
        botoes.classList.add('.ativa');

        const personagemSelecionado = document.querySelector('.container.ativa');
        personagemSelecionado.classList.remove('ativa');
        personagens[indice].classList.add('ativa');
    });
});