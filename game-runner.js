const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.getElementById("runner-area").appendChild(canvas);

canvas.width = 600;
canvas.height = 200;

let player = { x: 50, y: 150, width: 30, height: 30, color: "blue", dy: 0, jumpPower: -10, gravity: 0.5, grounded: true };
let obstacles = [];
let score = 0;
let gameOver = false;

function drawPlayer() {
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawObstacles() {
  ctx.fillStyle = "red";
  for (let obs of obstacles) {
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
  }
}

function updatePlayer() {
  player.y += player.dy;
  player.dy += player.gravity;

  if (player.y + player.height >= canvas.height) {
    player.y = canvas.height - player.height;
    player.dy = 0;
    player.grounded = true;
  }
}

function spawnObstacle() {
  let height = Math.random() * 30 + 20;
  obstacles.push({ x: canvas.width, y: canvas.height - height, width: 20, height: height });
}

function updateObstacles() {
  for (let obs of obstacles) {
    obs.x -= 5;

    if (
      player.x < obs.x + obs.width &&
      player.x + player.width > obs.x &&
      player.y < obs.y + obs.height &&
      player.y + player.height > obs.y
    ) {
      gameOver = true;
    }
  }
  obstacles = obstacles.filter(obs => obs.x + obs.width > 0);
}

function drawScore() {
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 20);
}

function loop() {
  if (gameOver) {
    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("Game Over! Score: " + score, 150, 100);
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawPlayer();
  drawObstacles();
  drawScore();

  updatePlayer();
  updateObstacles();

  if (Math.random() < 0.02) {
    spawnObstacle();
  }

  score++;
  requestAnimationFrame(loop);
}

document.addEventListener("keydown", function (e) {
  if (e.code === "Space" && player.grounded) {
    player.dy = player.jumpPower;
    player.grounded = false;
  }
});

loop();