//Generar número entre 1 y 100
let getComputerChoice = Math.floor(Math.random() * 100) + 1;
let computerChoice;

if (getComputerChoice <= 33) {
    computerChoice = "paper";
    } else if (getComputerChoice <= 66) {
        computerChoice = "rock";
    }
    else {
        computerChoice = "scissors";
    }


