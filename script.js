function startGame() {
  let script = document.createElement("script");
  script.src = "game.js";
  document.body.appendChild(script);
}

function startRunner() {
  document.getElementById("runner-area").classList.remove("hidden");
  let script = document.createElement("script");
  script.src = "game-runner.js";
  document.body.appendChild(script);
}