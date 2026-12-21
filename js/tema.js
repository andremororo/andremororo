const meta = document.querySelector('meta[name="color-scheme"]');
const botao = document.querySelector('#botao-tema');
const icone = botao.querySelector('img');

// Descobre o tema que o sistema está usando
let escuro = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Mostra o tema para o qual o botão vai mudar: sol no escuro, lua no claro
function atualizarIcone() {
    icone.src = escuro ? 'img/icones/sol.svg' : 'img/icones/lua.svg';
}

atualizarIcone();

botao.addEventListener('click', () => {
    escuro = !escuro;
    meta.content = escuro ? 'dark' : 'light';
    atualizarIcone();
});
