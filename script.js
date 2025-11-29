// Capturando elementos do DOM
const selectHumor = document.getElementById("humor");
const btn = document.getElementById("btn");
const mensagem = document.getElementById("mensagem");

function mostraMensagem() {
    const valor = selectHumor.value;

    if( valor === "feliz" ){
        mensagem.textContent = "Que bom que você está feliz! Continue espalhando alegra!";
        document.body.style.backgroundColor = "yellow"
    }
}

btn.addEventListener("click", mostraMensagem)