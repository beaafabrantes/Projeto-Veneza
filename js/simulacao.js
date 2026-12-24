import { etapas } from './etapas.js';
import { prepararPontos, definirAlvo } from './pontos-informativos.js';

const cena = document.querySelector('a-scene');
const agua = document.querySelector('#agua');
const cursorMira = document.querySelector('#cursor-mira');
const anoSimulacao = document.querySelector('#ano-simulacao');
const tituloMedidor = document.querySelector('#titulo-medidor');
const indicador = document.querySelector('#nivel-agua');
const barraAgua = document.querySelector('#barra-agua');
const estadoAgua = document.querySelector('#estado-agua');

const botaoIniciar = document.querySelector('#iniciar');
const botaoPausar = document.querySelector('#pausar');
const botaoContinuar = document.querySelector('#continuar');
const botaoRecomecar = document.querySelector('#recomecar');

const pontoAvancar = document.querySelector('#ponto-teste');
let etapaAtual = 0;
let estado = 'pronta';
let tempoDecorrido = 0;
let inicioDoTrecho = null;
let pedidoDeQuadro = null;

const { atualizarPontos, desligarChuva, reporPontos, painelDegeloAberto } =
  prepararPontos(() => ({ etapaAtual, estado }), atualizarControlos);

function atualizarControlos() {
  const podeAvancar =
    estado === 'pronta' && etapaAtual < etapas.length - 1;

  botaoIniciar.disabled = !podeAvancar;
  botaoPausar.disabled = estado !== 'aSubir';
  botaoContinuar.disabled = estado !== 'pausada';
  botaoRecomecar.disabled = etapaAtual === 0 && estado === 'pronta';

  if (etapaAtual === 0) {
    botaoIniciar.textContent = 'Iniciar';
  } else if (etapaAtual === 1) {
    botaoIniciar.textContent = 'Avançar para 2050';
  } else {
    botaoIniciar.textContent = 'Explorar futuro hipotético';
  }

  definirAlvo(pontoAvancar, podeAvancar);
  atualizarPontos();

  cursorMira.components.raycaster?.refreshObjects();
}

function mostrarNivel(centimetros) {
  if (centimetros === null) {
    tituloMedidor.textContent = 'Inundação extrema';
    indicador.textContent = 'Altura ilustrativa';
    return;
  }

  tituloMedidor.textContent = 'Nível do mar face a 1993';
  indicador.textContent = centimetros === 0 ? '0 cm' : `${centimetros} cm`;
}

function mostrarEtapaAtual() {
  anoSimulacao.textContent = etapas[etapaAtual].titulo;

  const mensagens = [
    'Pronta para iniciar',
    'Explora o ponto Degelo ou avança para 2050.',
    'Ativa a chuva ou explora o futuro hipotético.',
    'Cenário ilustrativo de inundação extrema.'
  ];

  estadoAgua.textContent = mensagens[etapaAtual];
  mostrarNivel(etapas[etapaAtual].centimetros);
  atualizarControlos();
}

// A altura do plano e o contador usam o mesmo progresso, mas escalas diferentes.
function desenharTransicao(progresso) {
  const origem = etapas[etapaAtual];
  const destino = etapas[etapaAtual + 1];

  agua.object3D.position.y =
    origem.altura + (destino.altura - origem.altura) * progresso;

  barraAgua.value = Math.round(progresso * 100);

  const centimetros = destino.centimetros === null
    ? null
    : Math.round(
      origem.centimetros + (destino.centimetros - origem.centimetros) * progresso
    );

  mostrarNivel(centimetros);
}

function animar(instante) {
  if (inicioDoTrecho === null) {
    inicioDoTrecho = instante;
  }

  const destino = etapas[etapaAtual + 1];
  const tempoTotal = tempoDecorrido + instante - inicioDoTrecho;
  const progresso = Math.min(1, tempoTotal / destino.duracao);

  desenharTransicao(progresso);

  if (progresso === 1) {
    pedidoDeQuadro = null;
    etapaAtual += 1;
    estado = 'pronta';
    mostrarEtapaAtual();
    return;
  }

  pedidoDeQuadro = requestAnimationFrame(animar);
}

function avancarEtapa() {
  if (botaoIniciar.disabled || painelDegeloAberto()) {
    return;
  }

  desligarChuva();
  estado = 'aSubir';
  tempoDecorrido = 0;
  inicioDoTrecho = null;

  anoSimulacao.textContent = etapaAtual === 2
    ? 'Futuro hipotético'
    : ['1993 → 2020 · Ilustrativo', '2020 → 2050 · Projeção'][etapaAtual];

  estadoAgua.textContent = 'A subir';
  desenharTransicao(0);
  atualizarControlos();

  pedidoDeQuadro = requestAnimationFrame(animar);
}

// Guarda o tempo acumulado para retomar sem voltar ao início da etapa.
function pausarSubida() {
  if (estado !== 'aSubir') {
    return;
  }

  cancelAnimationFrame(pedidoDeQuadro);
  pedidoDeQuadro = null;

  if (inicioDoTrecho !== null) {
    tempoDecorrido += performance.now() - inicioDoTrecho;
  }

  inicioDoTrecho = null;
  estado = 'pausada';
  estadoAgua.textContent = 'Em pausa';
  atualizarControlos();
}

function continuarSubida() {
  if (estado !== 'pausada') {
    return;
  }

  estado = 'aSubir';
  estadoAgua.textContent = 'A subir';
  atualizarControlos();

  pedidoDeQuadro = requestAnimationFrame(animar);
}

function recomecar() {
  if (pedidoDeQuadro !== null) {
    cancelAnimationFrame(pedidoDeQuadro);
  }

  pedidoDeQuadro = null;
  inicioDoTrecho = null;
  tempoDecorrido = 0;
  etapaAtual = 0;
  estado = 'pronta';
  reporPontos();
  agua.object3D.position.y = etapas[0].altura;
  barraAgua.value = 0;
  mostrarEtapaAtual();
}

botaoIniciar.addEventListener('click', avancarEtapa);
botaoPausar.addEventListener('click', pausarSubida);
botaoContinuar.addEventListener('click', continuarSubida);
botaoRecomecar.addEventListener('click', recomecar);
pontoAvancar.addEventListener('click', avancarEtapa);

if (cena.hasLoaded) {
  mostrarEtapaAtual();
} else {
  cena.addEventListener('loaded', mostrarEtapaAtual, { once: true });
}
