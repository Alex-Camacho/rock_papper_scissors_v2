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

//Variables para interfaz de resultados
const roundResult = document.querySelector(".roundResult");
const hScore = document.querySelector("#hScore");
const cScore = document.querySelector("#cScore");


//Event Listeners al pulsar botones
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

    const computerChoice = getComputerChoice();

    if (humanChoice === "rock" && computerChoice === "paper"){
        computerScore++;
        roundResult.textContent ="I win, paper beats rock.";
        console.log("I win, paper beats rock.");
    }   else if (humanChoice === "rock" && computerChoice === "scissors"){
        humanScore++;
        roundResult.textContent ="You win, rock beats scissors.";
        console.log("You win, rock beats scissors.");
    }   else if (humanChoice === "rock" && computerChoice === "rock"){
            roundResult.textContent = "Tie!";
            console.log("Tie!");
    }   else if (humanChoice === "paper" && computerChoice === "rock"){
        humanScore++;
        roundResult.textContent = "You win, paper beats rock.";
        console.log("You win, paper beats rock.");
    }   else if (humanChoice === "paper" && computerChoice === "scissors"){
        computerScore++;
        roundResult.textContent = "I win, scissors beats paper.";
        console.log("I win, scissors beats paper.");
    }   else if (humanChoice === "paper" && computerChoice === "paper"){
        roundResult.textContent = "Tie!";
        console.log("Tie!");
    }   else if (humanChoice === "scissors" && computerChoice === "rock"){
        computerScore++;
        roundResult.textContent = "I win, rock beats scissors";
        console.log("I win, rock beats scissors");
    }   else if (humanChoice === "scissors" && computerChoice === "paper"){
        humanScore++;
        roundResult.textContent = "You win, scissors beats paper.";
        console.log ("You win, scissors beats paper.");
    }   else if (humanChoice === "scissors" && computerChoice === "scissors"){
        roundResult.textContent = "Tie!";
        console.log("Tie!")
    }

    hScore.textContent = humanScore;
    cScore.textContent =computerScore;

    if (computerScore === 5 || humanScore === 5) {
        showFinalMessage();
    }
}



//Función para jugar una partida de 5 rondas


function showFinalMessage(){
    if(document.querySelector(".finalMessage")) return;

    const matchResult = document.createElement("p");
    matchResult.classList.add("finalMessage");

    if (computerScore === 5){
        matchResult.textContent = "I WIN THE GAME HAHAHA."
    }

    else if (humanScore === 5){
        matchResult.textContent = "NooOOooO you win..."
    }

    document.querySelector(".score").appendChild(matchResult);
}
