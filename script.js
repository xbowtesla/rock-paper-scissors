console.log("Hello World")

function getComputerChoice() {
    let number = Math.floor(Math.random() * 3 + 1); /* 0-1 becomes 0-3; 0 1 2 3; having 3 segments, each for rock, paper, and scissors*/
    
    if (number === 1) { 
        return "rock";
    } else if (number === 2) { 
        return "paper";
    } else { 
        return "scissors";
    }

}

// console.log(getComputerChoice());

function getHumanChoice() {
    let human_choice = prompt("rock, paper, or scissors?");
    return human_choice;
}

// console.log(getHumanChoice());

// let humanScore = 0;
// let computerScore = 0;

function playRound(humanChoice, computerChoice, humanScore, computerScore) {
    let humanChoiceCI = humanChoice.toLowerCase(); 

    if (humanChoiceCI === "rock") {
        if (computerChoice === "rock") {
            return "It's a draw!";
        } else if (computerChoice === "paper") {
            computerScore += 1;
            return "You lose! Paper beats Rock";
        } else if (computerChoice === "scissors") { /* better than else, because use else accept typos like "roc","pppaer", etc. */
            humanScore += 1;
            return "You win! Rock beats Scissors";
        }
    } else if (humanChoiceCI === "paper") {
        if (computerChoice === "rock") {
            humanScore += 1;
            return "You win! Paper beats Rock";
        } else if (computerChoice === "paper") {
            return "It's a draw!";
        } else if (computerChoice === "scissors") {
            computerScore += 1;
            return "You lose! Scissors beats Paper";
        }
    } else {
        if (computerChoice === "rock") {
            computerScore += 1;
            return "You lose! Rock beats Scissors";
        } else if (computerChoice === "paper") {
            humanScore += 1;
            return "You win! Scissors beats Paper";
        } else if (computerChoice === "scissors") { /* better than else, because use else accept typos like "roc","pppaer", etc. */
            return "It's a draw!";
        }
    }
    
}

// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();

// console.log(playRound(humanSelection, computerSelection));
// console.log(humanSelection);
// console.log(computerSelection);

function playGame() {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    let humanScore = 0;
    let computerScore = 0;

    for (let i=1; i<=5; i++) {
        console.log(playRound(humanSelection, computerSelection, humanScore, computerScore));
        console.log(humanSelection);
        console.log(computerSelection);
        console.log(humanScore);
        console.log(computerScore);
    }
}

console.log(playGame());