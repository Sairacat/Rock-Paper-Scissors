let computerScore = 0
let humanScore = 0
let isActive = true

const display = document.querySelector('div')
const buttons = document.querySelectorAll('button')
const result = document.createElement('p')
const score = document.createElement('p')
const final = document.createElement('p')
score.innerText =
`Human socre is ${humanScore}
 Computer score is ${computerScore}`
display.appendChild(result)
display.appendChild(score)
display.appendChild(final)
buttons.forEach(function(button) {
    button.addEventListener('click', playRound)
})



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

function updateScore() {
    score.innerText =
    `Human socre is ${humanScore}
     Computer score is ${computerScore}`
}


function playRound(e) {
    if(!isActive) return 
    let computerChoice = getComputerChoice()
    if(e.target.textContent.toLowerCase() === computerChoice) {
        result.textContent = 'It\'s a draw!'
    } else if(e.target.textContent.toLowerCase() == 'rock' && computerChoice == 'paper') {
        result.textContent = 'You lose! Paper beats Rock!'
        computerScore++
    } else if(e.target.textContent.toLowerCase() == 'rock' && computerChoice == 'scissors') {
        result.textContent = 'You win! Rock beats Scissors!'
        humanScore++
    } else if(e.target.textContent.toLowerCase() == 'paper' && computerChoice == 'rock') {
        result.textContent = 'You win! Paper beats Rock!'
        humanScore++
    } else if(e.target.textContent.toLowerCase() == 'paper' && computerChoice == 'scissors') {
        result.textContent = 'You lose! Scissors beat Paper!'
        computerScore++
    } else if(e.target.textContent.toLowerCase() == 'scissors' && computerChoice == 'rock') {
        result.textContent = 'You lose! Rock beats Scissors!'
        computerScore++
    } else {
        result.textContent = 'You win! Scissors beat paper!'
        humanScore++
    }

    updateScore()
    

    if(humanScore === 5) {
    final.textContent = `Your score is ${humanScore}, computer score is ${computerScore}. You are winner!`
    isActive = false
    } else if(computerScore === 5) {
    final.textContent = `Your score is ${humanScore}, computer score is ${computerScore}. Computer is the winner!`
    isActive = false
    }
}




