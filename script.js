function getComputerChoice() {
    let number = Math.floor(Math.random() * 3); 
    // 0-1 becomes 0-3; 0 1 2 3; having 3 segments, where each gets floored to 0 1 2 for rock, paper, scissors
                                                
    if (number === 0) { 
        return "rock";
    } else if (number === 1) { 
        return "paper";
    } else { 
        return "scissors";
    }
}

let rockBtn = document.querySelector("#rock");
let paperBtn = document.querySelector("#paper");
let scissorsBtn = document.querySelector("#scissors");

let result = document.querySelector("#result");

let human = document.querySelector("#human");
let computer = document.querySelector("#computer");

let humanScore = 0;
let computerScore = 0;
let playCount = 0;

function playGame(playerSelection) {
    let humanChoice = playerSelection;
        let computerChoice = getComputerChoice();
    function playRound() {
        if (humanChoice === "rock") {
            if (computerChoice === "rock") {
                result.textContent = "It's a draw! Both played Rock";
            } else if (computerChoice === "paper") {
                computerScore += 1;
                result.textContent = "You lose! Paper beats Rock";
            } else { 
                humanScore += 1;
                result.textContent = "You win! Rock beats Scissors";
            }
        } else if (humanChoice === "paper") {
            if (computerChoice === "rock") {
                humanScore += 1;
                result.textContent = "You win! Paper beats Rock";
            } else if (computerChoice === "paper") {
                result.textContent = "It's a draw! Both played Paper";
            } else {
                computerScore += 1;
                result.textContent = "You lose! Scissors beats Paper";
            }
        } else { 
            if (computerChoice === "rock") {
                computerScore += 1;
                result.textContent = "You lose! Rock beats Scissors";
            } else if (computerChoice === "paper") {
                humanScore += 1;
                result.textContent = "You win! Scissors beats Paper";
            } else {
                result.textContent = "It's a draw! Both played Scissors";
            }
        } 

        
    }
    playRound();
    human.textContent = `human: ${humanScore}`;
    computer.textContent = `computer: ${computerScore}`;

    let humanimg = document.querySelector("#humanimg");
    let compimg = document.querySelector("#compimg");

    if (humanChoice === "rock") {
        humanimg.src = "./rps images/therock.jpeg";
        humanimg.alt = "Rock";
    } else if (humanChoice === "paper") {
        humanimg.src = "./rps images/crumpledpaper.jpeg" 
        humanimg.alt = "Paper";
    } else {
        humanimg.src = "./rps images/bigscissors.jpeg"
        humanimg.alt = "Scissors";
    } 

    if (computerChoice === "rock") {
        compimg.src = "./rps images/therock.jpeg";
        compimg.alt = "Rock";
    } else if (computerChoice === "paper") {
        compimg.src = "./rps images/crumpledpaper.jpeg" 
        compimg.alt = "Paper";
    } else {
        compimg.src = "./rps images/bigscissors.jpeg"
        compimg.alt = "Scissors";
    } 

    let winnerText = document.createElement("p");
    if (humanScore > computerScore) {
        winnerText.textContent = "You win the set of 5!";
    } else if (humanScore < computerScore) {
        winnerText.textContent = "Computer wins the set of 5!";
    } else { 
        winnerText.textContent = "The set of 5 ends in a draw!";
    }

    playCount += 1;
    if (playCount % 5 === 0) {
        result.appendChild(winnerText);
    }
}   

rockBtn.addEventListener("click", () => playGame("rock"));
paperBtn.addEventListener("click", () => playGame("paper"));
scissorsBtn.addEventListener("click", () => playGame("scissors"));