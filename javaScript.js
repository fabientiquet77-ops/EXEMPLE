const img = document.getElementById("gato");

let posicao = 0;

function animar() {
    posicao += 2;
    img.style.left = posicao + "px"; // move para a direita

    requestAnimationFrame(animar);
}

animar();