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
// Dica: renomeie o arquivo para algo simples, ex: "assets/sprites.png
spriteSheet.src =
    "assets/Folhas de sprites de estudante pixel art.png";
const player = {
    x: 100,
    y: 320,
    width: 48,
    height: 64,
    speed: 4,
    frame: 0,
    moving: false,
    direction: "right"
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
function escolherPersonagem('elise') {
    personagemEscolhido = elise;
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
    player.y = 320;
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
    if (player.moving && animationFrame % 8 === 0) {
        player.frame = (player.frame + 1) % 4;
    }
    if (!player.moving) {
        player.frame = 0;
    }
}
// DESENHAR PERSONAGEM
function desenharPersonagem() {
    if (!imagemCarregada) return;
    ctx.save();
    if (player.direction === "left") {
        ctx.translate(player.x + player.width, player.y);
        ctx.scale(-1, 1);
        ctx.drawImage(
            spriteSheet,
            player.frame * 48,
            0,
            48,
            64,
            0,
            0,
            player.width,
            player.height
        );
    } else {
        ctx.drawImage(
            spriteSheet,
            player.frame * 48,
            0,
            48,
            64,
            player.x,
            player.y,
            player.width,
            player.height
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
