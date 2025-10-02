let humanScore = 0;
let computerScore = 0;
let roundWinner = ''
playGame();

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
   function getComputerChoice() {
  const choices = ["ROCK", "PAPER", "SCISSORS"];
  let randIndex = getRandomInt(0, 2);
   return (choices[randIndex]);
}

function getHumanChoice() {
    let move = prompt("what's your move(Rock, Paper, Scissors): ");
    if (!move) return null;
    move = move.toUpperCase();
    return move;
}
function playRound(humanSelection, computerSelection){
    console.log(`You chose: ${humanSelection}`);
    console.log(`Computer chose: ${computerSelection}`);

    if (humanSelection === computerSelection) {
        roundWinner = 'tie';
        console.log("It's a tie!")
    }
    if(
      (humanSelection === 'ROCK' && computerSelection === 'SCISSOR' ) ||
      (humanSelection === 'SCISSOR' && computerSelection === 'PAPER') ||
      (humanSelection === 'PAPER' && computerSelection === 'ROCK')
    ){
        humanScore++;
        roundWinner = 'player'
        console.log("You win this round!");
    }
    if (
    (computerSelection === 'ROCK' && humanSelection === 'SCISSORS') ||
    (computerSelection === 'SCISSORS' && humanSelection === 'PAPER') ||
    (computerSelection === 'PAPER' && humanSelection === 'ROCK')
  ) {
    computerScore++
    roundWinner = 'computer'
    console.log("Computer wins this round!");
  }
  console.log(`Score - You: ${humanScore} | Computer: ${computerScore}`);
  console.log('----------------------------');
}
function playGame(){
    for (let i = 0; i < 5; i++){
    let humanSelection = getHumanChoice();
    if(humanSelection === null){
        console.log("Game cancelled by user.");
        return;
    }
    let computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
}
         console.log("Final Results:");
  if (humanScore > computerScore) {
    console.log("🎉 You won the game!");
  } else if (humanScore < computerScore) {
    console.log("😢 Computer won the game.");
  } else {
    console.log("🤝 It's a tie!");
  }
}
