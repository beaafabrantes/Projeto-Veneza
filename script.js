
// Selecionar os elementos HTML

const agua = document.querySelector("#agua");

const btnIniciar = document.querySelector("#btnIniciar");
const btnPausar = document.querySelector("#btnPausar");
const btnContinuar = document.querySelector("#btnContinuar");

const estado = document.querySelector("#estado");


// Iniciar a subida da água

btnIniciar.addEventListener("click", function () {

    agua.emit("subir");

    estado.textContent =
        "Estado: subida da água iniciada.";

});


// Pausar a animação

btnPausar.addEventListener("click", function () {

    agua.emit("pausar");

    estado.textContent =
        "Estado: animação pausada.";

});


// Continuar a animação

btnContinuar.addEventListener("click", function () {

    agua.emit("continuar");

    estado.textContent =
        "Estado: animação retomada.";

});
