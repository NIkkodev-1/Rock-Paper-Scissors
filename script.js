let computerSelection;
let humanSelection;
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["ROCK", "PAPER", "SCISSORS"];
  computerSelection = choices[Math.floor(Math.random() * choices.length)]
}

function playRound() {
  if (humanSelection === computerSelection) {
    roundWinner = 'tie';
    narratorText.innerText = "It's a Tie.";
    checkWinner();
  }
  else if ((humanSelection === 'SCISSORS' && computerSelection === 'ROCK')) {
    narratorText.innerText = "Computer won.\nRock beats scissors. "
    ++computerScore;
    checkWinner();
  }
  else if ((humanSelection === 'PAPER' && computerSelection === 'SCISSORS')) {
    narratorText.innerText = "Computer won.\nScissors beats paper. "
    ++computerScore;
    checkWinner();
  }
  else if ((humanSelection === 'ROCK' && computerSelection === 'PAPER')) {
    narratorText.innerText = "Computer won.\nPaper beats rock. "
    ++computerScore;
    checkWinner();
  }
  else if ((humanSelection === 'SCISSORS' && computerSelection === 'PAPER')) {
    narratorText.innerText = "You won.\nScissors beats paper. "
    ++humanScore;
    checkWinner();
  }
  else if ((humanSelection === 'PAPER' && computerSelection === 'ROCK')) {
    narratorText.innerText = "You won.\nPaper beats rock. "
    ++humanScore;
    checkWinner();
  }
  else if ((humanSelection === 'ROCK' && computerSelection === 'SCISSORS')) {
    narratorText.innerText = "You won.\nRock beats scissors. "
    ++humanScore;
    checkWinner();
  }
  else {
    narratorText.innerText = "Something seems wrong.";
  }
}

// function to check winner
function checkWinner() {
  if (humanScore < 5 && computerScore < 5) {
  }else {
      declareWinner();
      humanScore = 0;
      computerScore = 0;
    }
  }

// function to declare winner
function declareWinner() {
  if (humanScore === 5) {
    narratorText.innerText = "You won the game!!\nHope you Enjoyed!";
  } else if (computerScore === 5) {
    narratorText.innerText = "You lost the game..\nBut don't lose hope\nLet's play another round.";
  }
}

//function to update score after each round
function updateScore() {
  score.innerText = `YOUR SCORE: ${humanScore} COMPUTER SCORE: ${computerScore}`
}

//Event listeners
const rockBtn = document.querySelector("#rock-btn"); 
const paperBtn = document.querySelector("#paper-btn"); 
const scissorsBtn = document.querySelector("#scissors-btn"); 
const score = document.querySelector("#scoreboard");
updateScore();
const narratorText = document.querySelector(".welcome-player");

rockBtn.addEventListener('click', function() {
  getComputerChoice();
  humanSelection = "ROCK";
  playRound();
  updateScore();
});

paperBtn.addEventListener('click', function(){
  getComputerChoice();
  humanSelection = "PAPER";
  playRound();
  updateScore();
})

scissorsBtn.addEventListener('click', function(){
  getComputerChoice();
  humanSelection = "SCISSORS";
  playRound();
  updateScore();
})

// HAND ANIMATION
const images = document.querySelectorAll(".fist-img");
const leftFist = images.item(0);
const rightFist = images.item(1);

rockBtn.addEventListener('click', function(){
  revealLeft();
  revealRight();
});

paperBtn.addEventListener('click', function(){
  revealLeft();
  revealRight();
});

scissorsBtn.addEventListener('click', function(){
  revealLeft();
  revealRight();
});

function revealLeft(){
  if (humanSelection === "ROCK"){
    leftFist.src = "images/rock.png";
  }
  else if(humanSelection === "PAPER"){
    leftFist.src = "images/paper.png";
  }
  else if(humanSelection === "SCISSORS"){
    leftFist.src = "images/scissors.png";
  } else {
    console.log("ERROR IS GENRATED");
  }
}
function revealRight(){
  if (computerSelection === "ROCK"){
    rightFist.src = "images/rock-inv.png";
  }
  else if(computerSelection === "PAPER"){
    rightFist.src = "images/paper-inv.png";
  }
  else if(computerSelection === "SCISSORS"){
    rightFist.src = "images/scissors-inv.png";
  }  else {
    console.log("ERROR IS GENRATED");
  }
};
