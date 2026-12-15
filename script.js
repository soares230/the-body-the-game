/* =====================================
   THE BODY: THE GAME
   Sistema principal
===================================== */
// ELEMENTOS DO JOGO
const menu = document.getElementById("menu");
const selecao = document.getElementById("selecao");
const game = document.getElementById("game");
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
// TAMANHO DA TELA
canvas.width = 800;
canvas.height = 450;

// PERSONAGEM
const spriteSheet = new Image();
// Spritesheet: 7 quadros de 180x310 (1 parada + 6 de caminhada)
spriteSheet.src = "sprites.png";

const FRAME_LARGURA = 180;
const FRAME_ALTURA = 310;
const player = {
    x: 100,
    y: 280,
    width: 70,
    height: 120,
    speed: 4,
    frame: 0,
    moving: false,
    direction: "right",
    altura: 0,        // altura do pulo (0 = no chão)
    velPulo: 0,
    pulando: false
};
// CONTROLES
const keys = {};
let jogoIniciado = false;
let imagemCarregada = false;
let iniciarQuandoCarregar = false;
let personagemEscolhido = null;
let animationFrame = 0;
// REGISTRO DAS TECLAS
window.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "]
        .includes(event.key.toLowerCase())) {
        event.preventDefault();
    }
});
window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});
// CARREGAMENTO DA IMAGEM
spriteSheet.onload = () => {
    imagemCarregada = true;
    console.log("Spritesheet carregada!");
    // Se o jogador já escolheu a personagem antes de carregar, começa agora
    if (iniciarQuandoCarregar) {
        iniciarQuandoCarregar = false;
        iniciarJogo();
    }
};
spriteSheet.onerror = () => {
    console.error("ERRO: não foi possível carregar a imagem.");
};
// TELAS
function abrirSelecao() {
    menu.style.display = "none";
    selecao.style.display = "flex";
}
function escolherPersonagem(nome) {
    personagemEscolhido = nome;
    selecao.style.display = "none";
    iniciarJogo();
}
// INICIAR O JOGO
function iniciarJogo() {
    if (!imagemCarregada) {
        console.log("Aguardando carregar a personagem...");
        iniciarQuandoCarregar = true;
        return;
    }
    game.style.display = "flex";
    jogoIniciado = true;
    player.x = 100;
    player.y = 280;
    player.altura = 0;
    player.velPulo = 0;
    player.pulando = false;
    loop();
}
// MOVIMENTAÇÃO
function atualizarPersonagem() {
    player.moving = false;
    if (keys["arrowright"] || keys["d"]) {
        player.x += player.speed;
        player.direction = "right";
        player.moving = true;
    }
    if (keys["arrowleft"] || keys["a"]) {
        player.x -= player.speed;
        player.direction = "left";
        player.moving = true;
    }
    if (keys["arrowup"] || keys["w"]) {
        player.y -= player.speed;
        player.moving = true;
    }
    if (keys["arrowdown"] || keys["s"]) {
        player.y += player.speed;
        player.moving = true;
    }
    // PULO (só a Elise pula) - barra de espaço

    if (keys[" "] && personagemEscolhido === "elise" && !player.pulando) {
        player.pulando = true;
        player.velPulo = 11;
    }

    if (player.pulando) {
        player.altura += player.velPulo;
        player.velPulo -= 0.7;

        if (player.altura <= 0) {
            player.altura = 0;
            player.velPulo = 0;
            player.pulando = false;
        }
    }

    // LIMITES DA TELA
    player.x = Math.max(
        0,
        Math.min(canvas.width - player.width, player.x)
    );
    player.y = Math.max(
        0,
        Math.min(canvas.height - player.height, player.y)
    );
    // ANIMAÇÃO
    animationFrame++;
    if (player.moving && animationFrame % 6 === 0) {
        player.frame = (player.frame + 1) % 6;
    }
    if (!player.moving) {
        player.frame = 0;
    }
}
// DESENHAR PERSONAGEM

function desenharPersonagem() {

    if (!imagemCarregada) return;

    ctx.imageSmoothingEnabled = false;

    // quadro 0 = parada, quadros 1 a 6 = caminhando, 3 = no ar
    let quadro = player.moving ? player.frame + 1 : 0;
    if (player.pulando) quadro = 3;

    const yDesenho = player.y - player.altura;

    // sombra no chão
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(
        player.x + player.width / 2,
        player.y + player.height - 2,
        player.width * 0.4 * (1 - player.altura / 300),
        6,
        0, 0, Math.PI * 2
    );
    ctx.fill();

    ctx.save();

    if (player.direction === "left") {
        ctx.translate(player.x + player.width, yDesenho);
        ctx.scale(-1, 1);

        ctx.drawImage(
            spriteSheet,
            quadro * FRAME_LARGURA, 0,
            FRAME_LARGURA, FRAME_ALTURA,
            0, 0,
            player.width, player.height
        );

    } else {

        ctx.drawImage(
            spriteSheet,
            quadro * FRAME_LARGURA, 0,
            FRAME_LARGURA, FRAME_ALTURA,
            player.x, yDesenho,
            player.width, player.height
        );
    }

    ctx.restore();
}

// DESENHAR CENÁRIO
function desenharCenario() {
    ctx.fillStyle = "#17101d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Chão provisório
    ctx.fillStyle = "#38243b";
    ctx.fillRect(0, 390, canvas.width, 60);
    ctx.fillStyle = "#d65b91";
    ctx.fillRect(0, 390, canvas.width, 3);
}
// LOOP PRINCIPAL
function loop() {
    if (!jogoIniciado) return;
    atualizarPersonagem();
    desenharCenario();
    desenharPersonagem();
    requestAnimationFrame(loop);
}
