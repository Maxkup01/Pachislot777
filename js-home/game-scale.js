
function resizeGame() {

    const scaleX = window.innerWidth / 1920;
    const scaleY = window.innerHeight / 1080;

    const scale = Math.min(scaleX, scaleY);

    const game = document.querySelector(
        "#home-game, #game-screen"
    );

    if (!game) return;

    game.style.setProperty("--game-scale", scale);
}

window.addEventListener("resize", resizeGame);

resizeGame();
