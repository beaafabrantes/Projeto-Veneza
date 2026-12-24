// Mantém os alvos visíveis e selecionáveis pela mira em simultâneo.
export function definirAlvo(alvo, disponivel) {
  alvo.setAttribute('visible', disponivel);
  alvo.classList.toggle('interativo', disponivel);
}

export function prepararPontos(obterSimulacao, atualizarControlos) {
  const pontoDegelo = document.querySelector('#ponto-degelo');
  const painelDegelo = document.querySelector('#painel-degelo');
  const videoDegelo = document.querySelector('#video-degelo');
  const pontoChuva = document.querySelector('#ponto-chuva');
  const efeitoChuva = document.querySelector('#efeito-chuva');
  const avisoChuva = document.querySelector('#aviso-chuva');

  let chuvaAtivada = false;

  function podeAbrirDegelo() {
    const { etapaAtual, estado } = obterSimulacao();
    return etapaAtual > 0 || estado !== 'pronta';
  }

  function podeAtivarChuva() {
    const { etapaAtual, estado } = obterSimulacao();
    return etapaAtual === 2 && estado === 'pronta' && !chuvaAtivada;
  }

  function atualizarPontos() {
    definirAlvo(pontoDegelo, podeAbrirDegelo());
    definirAlvo(pontoChuva, podeAtivarChuva());
  }

  function desligarChuva() {
    efeitoChuva.hidden = true;
    avisoChuva.hidden = true;
  }

  pontoDegelo.addEventListener('click', () => {
    if (podeAbrirDegelo() && !painelDegelo.open) {
      painelDegelo.showModal();
    }
  });

  painelDegelo.addEventListener('close', () => {
    videoDegelo.pause();
    videoDegelo.currentTime = 0;
  });

  pontoChuva.addEventListener('click', () => {
    if (!podeAtivarChuva()) {
      return;
    }

    chuvaAtivada = true;
    efeitoChuva.hidden = false;
    avisoChuva.hidden = false;
    atualizarControlos();
  });

  function reporPontos() {
    chuvaAtivada = false;
    desligarChuva();
  }

  return { atualizarPontos, desligarChuva, reporPontos, painelDegeloAberto: () => painelDegelo.open };
}
