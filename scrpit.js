function getComputerChoice() {
    let dice = Math.random()
    if(dice < 0.3333333) {
        return 'rock'
    } else if(dice > 0.3333333 && dice < 0.6666666) {
        return 'paper'
    } else {
        return 'scissors'
    }
}

function getHumanChoice() {
    let answer = prompt('What do you choose?')
    return answer.toLowerCase()
}

let computerScore = 0
let humanScore = 0


function playRound(humanChoice, computerChoice) {
    if(humanChoice === computerChoice) {
        alert('It\'s a tie!')
    } else if(humanChoice == 'rock' && computerChoice == 'paper') {
        alert('You lose! Paper beats Rock!')
        computerScore++
    } else if(humanChoice == 'rock' && computerChoice == 'scissors') {
        alert('You win! Rock beats Scissors!')
        humanScore++
    } else if(humanChoice == 'paper' && computerChoice == 'rock') {
        alert('You win! Paper beats Rock!')
        humanScore++
    } else if(humanChoice == 'paper' && computerChoice == 'scissors') {
        alert('You lose! Scissors beat Paper!')
        computerScore++
    } else if(humanChoice == 'scissors' && computerChoice == 'rock') {
        alert('You lose! Rock beats Scissors!')
        computerScore++
    } else {
        alert('You win! Scissors beat paper!')
        humanScore++
    }
}


for(let i = 0; i <= 5; i++) {
    if(i < 5) {
        playRound(getHumanChoice(), getComputerChoice())
    } else {
        if(humanScore > computerScore) {
            alert(`You win! Your score is ${humanScore}, Computer score is ${computerScore}.`)
        } else if(humanScore < computerScore) {
            alert(`You lose! Your score is ${humanScore}, Computer score is ${computerScore}.`)
        } else {
            alert(`Tie! Your score is ${humanScore}, Computer score is ${computerScore}.`)
        }
    }
}


