let countPlayers;
let playersCards = [];
let allPlayers;
let currentPlayer;
let newDice = 3;

document.querySelector("#startBtn").addEventListener("click", startGame);

function startGame() {
  allPlayers = parseInt(document.querySelector("#playersInput").value);
  playersCards = [];

  for (let i = 0; i < allPlayers; i++) {
    playersCards.push([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  }

  currentPlayer = 0;
  document.querySelector("#setup").style.display = "none";
  document.querySelector("#game").style.display = "block";

  renderCards();
  renderTurn();
}

function removeCards(cardsToRemove) {
  playersCards[currentPlayer] = playersCards[currentPlayer].filter(
    (card) => !cardsToRemove.includes(card),
  );

  if (isGameOver()) {
    restartGame();
    restartWithNewPlayers();
    renderCards();
  }
  currentPlayer = (currentPlayer + 1) % allPlayers;
  renderCards();
  renderTurn();
}

function renderTurn() {
  let d1 = rollDice();
  let d2 = rollDice();

  let player = document.querySelector("#player");
  player.innerHTML = `<h3>Turn of Player №${currentPlayer + 1}</h3><p>Has fallen: ${d1} and ${d2}</p>`;

  let b1 = document.createElement("button");
  b1.innerText = `Remove ${d1} and ${d2}`;
  if (
    playersCards[currentPlayer].includes(d1) ||
    playersCards[currentPlayer].includes(d2)
  ) {
    b1.onclick = () => removeCards([d1, d2]);
  } else {
    b1.disabled = true;
  }

  let b2 = document.createElement("button");
  b2.innerText = `Remove sum: ${d1 + d2}`;
  if (playersCards[currentPlayer].includes(d1 + d2)) {
    b2.onclick = () => removeCards([d1 + d2]);
  } else {
    b2.disabled = true;
  }

  const rollNewDice = document.createElement("button");
  rollNewDice.innerText = `Roll dice x${newDice}`;
  if (newDice > 0) {
    rollNewDice.onclick = () => {
      --newDice;
      renderTurn();
    };
  } else {
    rollNewDice.disabled = true;
  }

  let skipbtn = document.createElement("button");
  skipbtn.innerText = "Pass to next player";
  skipbtn.onclick = () => {
    currentPlayer = (currentPlayer + 1) % allPlayers;
    newDice = 3;
    renderTurn();
  };

  let choice = document.querySelector("#choice");
  choice.innerHTML = "";

  choice.appendChild(b1);
  choice.appendChild(b2);
  choice.appendChild(skipbtn);
  choice.appendChild(rollNewDice);
}

function renderCards() {
  let cardsEl = document.querySelector("#cards");
  cardsEl.innerHTML = "";

  playersCards.forEach((cards, index) => {
    let block = document.createElement("div");

    block.style.border = "3px solid #bebebe";
    block.innerHTML = `<h4>Player ${index + 1}</h4>`;

    let row = document.createElement("div");
    row.className = "tile-row";

    for (let i = 1; i <= 12; i++) {
      let div = document.createElement("div");
      div.className = "tile";
      div.innerText = i;
      div.style.color = cards.includes(i) ? "red" : "green";
      div.style.borderColor = cards.includes(i) ? "red" : "green";
      row.appendChild(div);
    }
    block.appendChild(row);
    cardsEl.appendChild(block);
  });
}

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function isGameOver() {
  if (playersCards[currentPlayer].length == 0) {
    document.querySelector("#game").style.display = "none";
    document.querySelector("#win").innerHTML =
      `<h2 style="color: green;">Win Player №${currentPlayer + 1}!</h2>`;
    document.querySelector("#choice").innerHTML = "";
    return true;
  }
  return false;
}

function restartGame() {
  const restart = document.querySelector("#restart");
  restart.innerHTML = "";
  const btn = document.createElement("button");
  btn.innerText = "Restart";
  btn.onclick = () => {
    document.querySelector("#win").innerHTML = "";
    restart.innerHTML = "";
    startGame();
  };
  restart.appendChild(btn);
}

function restartWithNewPlayers() {
  const restartNew = document.querySelector("#restartNew");
  restartNew.innerHTML = "";
  const btnNew = document.createElement("button");
  btnNew.innerText = "Restart with a new players";
  btnNew.onclick = () => {
    document.querySelector("#setup").style.display = "block";
    document.querySelector("#restart").innerHTML = "";
    document.querySelector("#win").innerHTML = "";
    document.querySelector("#restartNew").innerHTML = "";
  };
  restartNew.appendChild(btnNew);
}
