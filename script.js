// Capturando elementos do DOM
const selectHumor = document.getElementById("humor");
const btn = document.getElementById("btn");
const mensagem = document.getElementById("mensagem");
const imagem = document.getElementById('imagem');

function mostraMensagem() {
    const valor = selectHumor.value;
   
    if (valor === "none") {
        mensagem.textContent = "Selecione uma emoção e veja a mensagem!";
        imagem.src = "https://s2-ge.glbimg.com/nemHzExGase2skq787uRnJSYG88=/0x0:1280x1280/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2024/Q/L/ey3JjHRKOBFhWb6bCQDA/pixar.jpg";
        document.body.style.background = "linear-gradient(to right, red, orange, yellow, green, blue, aquamarine, #C8A2C8, purple, pink)";
        return;
    }

    if (valor === "feliz") {
        mensagem.textContent = "A alegria não é algo que se encontra, é algo que se cultiva dentro de nós todos os dias!";
        imagem.src = "https://cdn.culturagenial.com/imagens/alegria-cke.jpg?class=article";
        document.body.style.background = "yellow";
    }

    if (valor === "triste") {
        mensagem.textContent = "Não há dor que dure para sempre, nem tempestade que o tempo não leve!";
        imagem.src = "https://miro.medium.com/1*DP-nil6k3etToaslbOGXlA.jpeg";
        document.body.style.background = "blue";
    }

    if (valor === "medroso") {
        mensagem.textContent = "A coragem não é a ausência do medo, mas a ação apesar dele!";
        imagem.src = "https://www.folhadepiraju.com/assets/uploads/images/image%20(4)(1).png";
        document.body.style.background = "purple";
    }

    if (valor === "irritado") {
        mensagem.textContent = "Persistir na raiva é como apanhar um pedaço de carvão quente com a intenção de o atirar em alguém. É você que se queima!";
        imagem.src = "https://vidaeacao.com.br/wp-content/uploads/2024/07/raiva.png";
        document.body.style.background = "red";
    }

    if (valor === "enojado") {
        mensagem.textContent = "Naturalmente é seu mecanismo de defesa, preste atenção no que seu corpo te diz!";
        imagem.src = "https://i0.wp.com/essenciaexponencial.com.br/wp-content/uploads/2023/11/nojinho.jpeg?resize=800%2C800&ssl=1";
        document.body.style.background = "green";
    }

    if (valor === "ansioso") {
        mensagem.textContent = "Deus não fez tudo num só dia, o que me faz pensar que eu possa?";
        imagem.src = "https://i.pinimg.com/originals/5b/b7/65/5bb7653fa702860c272d3b92a7a9226b.jpg";
        document.body.style.background = "orange";
    }

    if (valor === "envergonhado") {
        mensagem.textContent = "Se você já construiu castelos no ar, não tenha vergonha deles. Estão onde devem estar. Agora, dê-lhes alicerces!";
        imagem.src = "https://i.pinimg.com/736x/c0/00/c3/c000c3eba9b37ded5ecf7b61918a26a8.jpg";
        document.body.style.background = "pink";
    }

    if (valor === "invejoso") {
        mensagem.textContent = "Quem tem gratidão e propósito não tem tempo para olhar para o lado!";
        imagem.src = "https://pt.quizur.com/_image?href=https://dev-beta.quizur.com/storage/v1/object/public//imagens//20270283/470b3af6-c52b-4bae-b308-df28720b65c3.png&w=600&h=600&f=webp";
        document.body.style.background = "aquamarine";
    }

    if (valor === "entediado") {
        mensagem.textContent = "Não é o tédio a doença do aborrecimento de nada ter que fazer, mas a doença maior de se sentir que não vale a pena fazer nada!";
        imagem.src = "https://institucional.plantec.com/wp-content/uploads/2024/06/tedio.png";
        document.body.style.background = "#C8A2C8";
    }
}

btn.addEventListener("click", mostraMensagem)