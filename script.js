// =================================
// THE BODY: THE GAME
// Sistema de personagens
// =================================
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 800;
canvas.height = 450;
const spriteSheet = new Image();
spriteSheet.src = "assets/Folhas de sprites de estudante pixel art.png";
const player = {
    x: 100,
    y: 300,
    width: 48,
    height: 64,
    speed: 3,
    frame: 0,
    direction: "right",
    moving: false
};
const keys = {};
window.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;
});
window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});
function update() {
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
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));
    if (player.moving) {
        player.frame = (player.frame + 1) % 4;
    } else {
        player.frame = 0;
    }
}
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Fundo provisório
    ctx.fillStyle = "#17101d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (spriteSheet.complete && spriteSheet.naturalWidth > 0) {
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
    requestAnimationFrame(gameLoop);
}
function gameLoop() {
    update();
    draw();
}
spriteSheet.onload = () => {
    gameLoop();
};
spriteSheet.onerror = () => {
    console.error("Não foi possível carregar a spritesheet.");
};
const startButton = document.getElementById("startButton");
if (startButton) {
    startButton.addEventListener("click", () => {
        const menu = document.getElementById("menu");
        const game = document.getElementById("game");
        if (menu) menu.style.display = "none";
        if (game) game.style.display = "block";
        console.log("The Body começou!");
    });
}
