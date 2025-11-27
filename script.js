const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");

const result = document.querySelector(".result");
const resultBox = document.querySelector(".result-container")
const yourScore = document.querySelector(".score-1");
const computerScore = document.querySelector(".score-2");

let yourPoints = 0;
let computerPoints = 0;
function showResult(){ resultBox.classList.add('show-result', 'results') }



function computerPlay() {
  const choice = Math.floor(Math.random() * 3);
  if (choice === 0) {
    return "rock";
  } else if (choice === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}


rock.addEventListener("click", () => {
  if (computerPlay() === 'paper') {
    result.innerHTML = 'Você perdeu!'
    computerPoints += 1;
    computerScore.innerHTML = computerPoints;
    showResult()
  } else if (computerPlay() === 'rock') {
    result.innerHTML = 'O jogo empatou..'
    showResult()
  } else {
    result.innerHTML = 'Você ganhou!'
    yourPoints += 1;
    yourScore.innerHTML = yourPoints;
    showResult()
  }
})
paper.addEventListener("click", () => {
  if (computerPlay() === 'paper') {
    result.innerHTML = 'O jogo empatou..'
    showResult()
  } else if (computerPlay() === 'rock') {
    result.innerHTML = 'Você ganhou!'
    yourPoints += 1;
    yourScore.innerHTML = yourPoints;
    showResult()
  } else {
    result.innerHTML = 'Você perdeu!'
    computerPoints += 1;
    computerScore.innerHTML = computerPoints;
    showResult()
  }
})
scissors.addEventListener("click", () => {
  if (computerPlay() === 'paper') {
    result.innerHTML = 'Você ganhou!'
    yourPoints += 1;
    yourScore.innerHTML = yourPoints;
    showResult()
  } else if (computerPlay() === 'rock') {
    result.innerHTML = 'Você perdeu!'
    computerPoints += 1;
    computerScore.innerHTML = computerPoints;
    showResult()
  } else {
    result.innerHTML = 'O jogo empatou..'
    showResult()
  }
})

