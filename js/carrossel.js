const carrossel = document.querySelector('#carrossel');
const lista = carrossel.querySelector('.carrossel-lista');
const botaoPausa = document.querySelector('#carrossel-pausa');

// Respeita quem pediu menos animação no sistema
const menosAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!menosAnimacao) {
    // Duplica a lista para a rolagem não ter emenda
    const copia = lista.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true'); // leitor de tela não lê duas vezes
    lista.after(copia);

    carrossel.classList.add('rolando');
    carrossel.removeAttribute('tabindex');
}

// O botão de pausa é opcional: só funciona se existir no HTML
if (botaoPausa && !menosAnimacao) {
    botaoPausa.hidden = false;

    botaoPausa.addEventListener('click', () => {
        const pausado = carrossel.classList.toggle('pausado');
        botaoPausa.textContent = pausado ? 'Continuar' : 'Pausar';
    });
}
