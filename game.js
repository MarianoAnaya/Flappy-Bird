

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('scoreDisplay');
const messageArea = document.getElementById('messageArea');


let gameRunning = false;
let score = 0;
let gravity = 0.5;
let bird = { x: 50, y: 300, radius: 15, velocity: 0, lift: -10 };
let pipes = [];
let frame = 0;
let pipeGap = 150;
let pipeSpeed = 3; // Velocidad inicial


document.addEventListener('keydown', (e) => {
 if (e.key === ' ') {
  if (!gameRunning) {
  startGame();
  }
  bird.velocity = bird.lift;
 }
});


function startGame() {
 gameRunning = true;
 score = 0;
 bird.y = 300;
 bird.velocity = 0;
 pipes = [];
 frame = 0;
 pipeSpeed = 3; // Reset speed
 messageArea.style.display = 'none';
 requestAnimationFrame(gameLoop);
}


function gameLoop() {
 if (!gameRunning) return;


 ctx.clearRect(0, 0, canvas.width, canvas.height);
 
 // Mover y dibujar pájaro
 bird.velocity += gravity;
 bird.y += bird.velocity;
 ctx.fillStyle = 'yellow';
 ctx.beginPath();
 ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
 ctx.fill();


 // tuberias y eso
 if (frame % 100 === 0) { // Generar nueva tubería cada ~100 frames
  let pipeY = Math.random() * (canvas.height - pipeGap - 50) + 25;
  pipes.push({
  x: canvas.width,
  y: pipeY,
  width: 50,
  topHeight: pipeY,
  bottomHeight: canvas.height - pipeY - pipeGap,
  passed: false
  });
 }


 for (let i = 0; i < pipes.length; i++) {
  pipes[i].x -= pipeSpeed; // Usar velocidad variable
  
  ctx.fillStyle = 'green';
  ctx.fillRect(pipes[i].x, 0, pipes[i].width, pipes[i].topHeight);
  ctx.fillRect(pipes[i].x, pipes[i].topHeight + pipeGap, pipes[i].width, pipes[i].bottomHeight);


  // chocar
  if (bird.x + bird.radius > pipes[i].x && bird.x - bird.radius < pipes[i].x + pipes[i].width &&
  (bird.y - bird.radius < pipes[i].topHeight || bird.y + bird.radius > pipes[i].topHeight + pipeGap)) {
  gameOver();
  return;
  }


  // velocidad y puntos
  if (pipes[i].x + pipes[i].width < bird.x && !pipes[i].passed) {
  pipes[i].passed = true;
  score++;
  scoreDisplay.innerHTML = `Puntuación: ${score}`;
  // Aumentar dificultad: incrementar velocidad cada cierto número de puntos
  if (score % 5 === 0) { // Aumentar velocidad cada 5 puntos
   pipeSpeed += 0.5;
   // Opcional: reducir pipeGap para más dificultad
   // pipeGap -= 2; 
  }
  }
 }


 
 pipes = pipes.filter(pipe => pipe.x + pipe.width > 0);


 // suelo y Cielo chocar
 if (bird.y + bird.radius >= canvas.height || bird.y - bird.radius <= 0) {
  gameOver();
  return;
 }


 frame++;
 requestAnimationFrame(gameLoop);
}


function gameOver() {
 gameRunning = false;
 messageArea.innerHTML = 'Game Over. Pulsa Espacio para Reiniciar.';
 messageArea.style.display = 'block';
}