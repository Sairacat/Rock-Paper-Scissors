function getComputerChoice() {
    let dice = Math.random()
    if(dice < 0.333) {
        return 'rock'
    } else if(dice > 0.333 && dice < 0.666) {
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

const computerSelection = getComputerChoice()
const humanSelection = getHumanChoice()

function playRound(humanChoice, computerChoice) {
    if(humanChoice === computerChoice) {
        console.log('It\'s a tie!')
    } else if(humanChoice == 'rock' && computerChoice == 'paper') {
        console.log('You lose! Paper beats Rock!')
        computerScore++
    } else if(humanChoice == 'rock' && computerChoice == 'scissors') {
        console.log('You win! Rock beats Scissors!')
        humanScore++
    } else if(humanChoice == 'paper' && computerChoice == 'rock') {
        console.log('You win! Paper beats Rock!')
        humanScore++
    } else if(humanChoice == 'paper' && computerChoice == 'scissors') {
        console.log('You lose! Scissors beat Paper!')
        computerScore++
    } else if(humanChoice == 'scissors' && computerChoice == 'rock') {
        console.log('You lose! Rock beats Scissors!')
        computerScore++
    } else {
        console.log('You win! Scissors beat paper!')
        humanScore++
    }
}

playRound(humanSelection, computerSelection)
