// Painéis do menu e aviso de orientação antes de entrar na cena.
const botaoInstrucoes = document.querySelector('#abrir-instrucoes');
const painelInstrucoes = document.querySelector('#instrucoes');

botaoInstrucoes.addEventListener('click', () => {
    painelInstrucoes.showModal();
});

  const botaoSobre = document.querySelector('#abrir-sobre');
const painelSobre = document.querySelector('#sobre');

botaoSobre.addEventListener('click', () => {
  painelSobre.showModal();
});

const botaoCreditos = document.querySelector('#abrir-creditos');
const painelCreditos = document.querySelector('#creditos');

botaoCreditos.addEventListener('click', () => {
  painelCreditos.showModal();
});

const linkIniciar = document.querySelector('#iniciar-experiencia');
const painelOrientacao = document.querySelector('#painel-orientacao');

linkIniciar.addEventListener('click', (evento) => {
  const ecraVerticalComToque = window.matchMedia(
    '(pointer: coarse) and (orientation: portrait)'
  ).matches;

  if (ecraVerticalComToque) {
    evento.preventDefault();
    painelOrientacao.showModal();
  }
});
