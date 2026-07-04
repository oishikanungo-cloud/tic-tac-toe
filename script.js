const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.querySelector("#statusText");
const turnChip = document.querySelector("#turnChip");
const xScore = document.querySelector("#xScore");
const oScore = document.querySelector("#oScore");
const drawScore = document.querySelector("#drawScore");
const newRoundButton = document.querySelector("#newRound");
const resetAllButton = document.querySelector("#resetAll");
const modal = document.querySelector("#resultModal");
const resultTitle = document.querySelector("#resultTitle");
const resultKicker = document.querySelector("#resultKicker");
const playAgainButton = document.querySelector("#playAgain");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = {
  X: 0,
  O: 0,
  draw: 0,
};

function updateTurnDisplay() {
  const mark = turnChip.querySelector(".turn-mark");
  mark.textContent = currentPlayer;
  mark.className = `turn-mark ${currentPlayer.toLowerCase()}`;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function renderScores() {
  xScore.textContent = scores.X;
  oScore.textContent = scores.O;
  drawScore.textContent = scores.draw;
}

function findWinner() {
  for (const line of winningLines) {
    const [a, b, c] = line;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        player: board[a],
        line,
      };
    }
  }

  return null;
}

function showResult(title, kicker = "Round complete") {
  resultTitle.textContent = title;
  resultKicker.textContent = kicker;
  modal.classList.remove("hidden");
}

function finishRound(result) {
  gameActive = false;
  cells.forEach((cell) => {
    cell.disabled = true;
  });

  if (result?.player) {
    scores[result.player] += 1;
    result.line.forEach((index) => cells[index].classList.add("win"));
    statusText.textContent = `Player ${result.player} wins`;
    showResult(`Player ${result.player} wins!`, "Three in a row");
  } else {
    scores.draw += 1;
    statusText.textContent = "It's a draw";
    showResult("It's a draw!", "No spaces left");
  }

  renderScores();
}

function placeMark(cell, index) {
  board[index] = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.innerHTML = `<span class="mark">${currentPlayer}</span>`;
  cell.disabled = true;
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index]) {
    return;
  }

  placeMark(cell, index);

  const winner = findWinner();
  if (winner) {
    finishRound(winner);
    return;
  }

  if (board.every(Boolean)) {
    finishRound(null);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateTurnDisplay();
}

function startRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  modal.classList.add("hidden");

  cells.forEach((cell) => {
    cell.className = "cell";
    cell.innerHTML = "";
    cell.disabled = false;
  });

  updateTurnDisplay();
}

function resetAll() {
  scores = {
    X: 0,
    O: 0,
    draw: 0,
  };
  renderScores();
  startRound();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

newRoundButton.addEventListener("click", startRound);
playAgainButton.addEventListener("click", startRound);
resetAllButton.addEventListener("click", resetAll);

renderScores();
updateTurnDisplay();
