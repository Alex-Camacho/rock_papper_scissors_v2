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


function getHumanChoice () {
    return prompt ("Rock, paper or scissors?","");
}