const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const overlay = document.getElementById('overlay');
const resultText = document.getElementById('result-text');
const resultIcon = document.getElementById('result-icon');
const winsX = document.getElementById('wins-x');
const winsO = document.getElementById('wins-o');
const drawsEl = document.getElementById('draws');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');

const WINNING_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;
let score = { X: 0, O: 0, draws: 0 };

function init() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  cells.forEach(cell => {
    cell.innerHTML = '';
    cell.classList.remove('taken', 'winner');
  });
  updateStatus();
  highlightActiveScore();
}

function updateStatus() {
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function highlightActiveScore() {
  scoreX.classList.toggle('active', currentPlayer === 'X');
  scoreO.classList.toggle('active', currentPlayer === 'O');
}

function getWinner() {
  for (const [a, b, c] of WINNING_COMBOS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], combo: [a, b, c] };
    }
  }
  return null;
}

function handleClick(e) {
  const cell = e.currentTarget;
  const idx = parseInt(cell.dataset.index);
  if (gameOver || board[idx]) return;

  board[idx] = currentPlayer;
  cell.classList.add('taken');
  cell.innerHTML = `<img src="images/${currentPlayer.toLowerCase()}.svg" alt="${currentPlayer}" />`;

  const result = getWinner();
  if (result) {
    result.combo.forEach(i => cells[i].classList.add('winner'));
    score[result.winner]++;
    updateScoreboard();
    showResult(`Player ${result.winner} Wins! 🎉`, result.winner);
    gameOver = true;
    return;
  }

  if (board.every(Boolean)) {
    score.draws++;
    updateScoreboard();
    showResult("It's a Draw! 🤝", null);
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
  highlightActiveScore();
}

function updateScoreboard() {
  winsX.textContent = score.X;
  winsO.textContent = score.O;
  drawsEl.textContent = score.draws;
}

function showResult(message, winner) {
  resultText.textContent = message;
  resultIcon.innerHTML = winner
    ? `<img src="images/${winner.toLowerCase()}.svg" alt="${winner}" />`
    : `<img src="images/draw.svg" alt="Draw" />`;
  overlay.classList.add('show');
}

cells.forEach(cell => cell.addEventListener('click', handleClick));

document.getElementById('restart-btn').addEventListener('click', () => {
  overlay.classList.remove('show');
  init();
});

document.getElementById('reset-score-btn').addEventListener('click', () => {
  score = { X: 0, O: 0, draws: 0 };
  updateScoreboard();
  init();
});

document.getElementById('play-again-btn').addEventListener('click', () => {
  overlay.classList.remove('show');
  init();
});

init();
