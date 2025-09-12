//Función para generar por ordenador número entre 1 y 100
function getComputerChoice () {
    let random = Math.floor(Math.random() * 100) + 1;
   
    if (random <= 33) {
        return "paper";
        } else if (random <= 66) {
        return "rock";
        }
        else {
        return "scissors";
        }
    }

/* //Función con prompt para elección de jugador
function getHumanChoice () {
    return prompt ("Rock, paper or scissors?","");
} */

//Variables para scores
let humanScore = 0;
let computerScore = 0;

//Asignación de variables a botones
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");

rock.addEventListener("click", () => {
    let humanChoice = "rock";
    playRound("rock");
})

paper.addEventListener("click", () => {
    playRound("paper");
})

scissors.addEventListener("click", () => {
    playRound("scissors");
})

//Función para jugar rondas
function playRound (humanChoice){
    //Generación de elecciones
    //const humanChoice = getHumanChoice().toLowerCase();
    const computerChoice = getComputerChoice();

    if (humanChoice === "rock" && computerChoice === "paper"){
        computerScore++;
        console.log("I win, paper beats rock.");
    }   else if (humanChoice === "rock" && computerChoice === "scissors"){
        humanScore++;
        console.log("You win, rock beats scissors.");
    }   else if (humanChoice === "rock" && computerChoice === "rock"){
            console.log("Tie!");
    }   else if (humanChoice === "paper" && computerChoice === "rock"){
        humanScore++;
        console.log("You win, paper beats rock.");
    }   else if (humanChoice === "paper" && computerChoice === "scissors"){
        computerScore++;
        console.log("I win, scissors beats paper.");
    }   else if (humanChoice === "paper" && computerChoice === "paper"){
        console.log("Tie!");
    }   else if (humanChoice === "scissors" && computerChoice === "rock"){
        computerScore++;
        console.log("I win, rock beats scissors");
    }   else if (humanChoice === "scissors" && computerChoice === "paper"){
        humanScore++;
        console.log ("You win, scissors beats paper.");
    }   else if (humanChoice === "scissors" && computerChoice === "scissors"){
        console.log("Tie!")
    }
}



//Función para jugar una partida de 5 rondas
/* function playGame() {
    playRound ();
    playRound ();
    playRound ();
    playRound ();
    playRound ();
    if (humanScore > computerScore){
        console.log("You win the game.");
    }   else if (computerScore > humanScore) {
        console.log("You lose the game.");
    }   else {
        console.log ("It's a tie.");
    }
} */
