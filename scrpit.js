let computerScore = 0
let humanScore = 0
let isActive = true
let humanSelection = ''


const humanscoreDisplay = document.querySelector('.humanscore')
const computerscoreDisplay = document.querySelector('.computerscore')
humanscoreDisplay.textContent = humanScore
computerscoreDisplay.textContent = computerScore


const display = document.querySelector('div')
const buttons = document.querySelectorAll('.humanselect')
const play = document.querySelector('.play')
const restart = document.querySelector('.restart')
const result = document.querySelector('.result')
const final = document.querySelector('.final')


buttons.forEach(function(button) {
    button.addEventListener('click', function(e) {
        let isClicked = e.target.classList.contains('active')
        buttons.forEach(btn => btn.classList.remove('active'))
        humanSelection = ''
        if(!isClicked) {
            e.target.classList.add('active')
            humanSelection = e.target.textContent.toLowerCase()
    }
  })
})
play.addEventListener('click', playRound)
restart.addEventListener('click', function() {
    humanScore = 0
    computerScore = 0
    updateScore()
    isActive = true
    result.textContent = ''
    final.textContent = ''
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
    humanscoreDisplay.textContent = humanScore
    computerscoreDisplay.textContent = computerScore
}


function playRound(e) {
    if(!isActive) return 
    if(humanSelection === '') {
        result.textContent = 'Please select a button!'
        return
    }
    let computerChoice = getComputerChoice()
    if(humanSelection === computerChoice) {
        if(result.textContent === 'It\'s a draw!') {
            result.textContent = 'It\'s a draw! Again!'
        } else {
            result.textContent = 'It\'s a draw!'
        }
    } else if(humanSelection == 'rock' && computerChoice == 'paper') {
        result.textContent = 'You lose! Paper beats Rock!'
        computerScore++
    } else if(humanSelection == 'rock' && computerChoice == 'scissors') {
        result.textContent = 'You win! Rock beats Scissors!'
        humanScore++
    } else if(humanSelection == 'paper' && computerChoice == 'rock') {
        result.textContent = 'You win! Paper beats Rock!'
        humanScore++
    } else if(humanSelection == 'paper' && computerChoice == 'scissors') {
        result.textContent = 'You lose! Scissors beat Paper!'
        computerScore++
    } else if(humanSelection == 'scissors' && computerChoice == 'rock') {
        result.textContent = 'You lose! Rock beats Scissors!'
        computerScore++
    } else {
        result.textContent = 'You win! Scissors beat paper!'
        humanScore++
    }

    updateScore()
    

    if(humanScore === 5 || computerScore === 5) {
        isActive = false
        if(humanScore > computerScore) {
            final.textContent = `${humanScore} : ${computerScore} You win!`
        } else {
            final.textContent = `${humanScore} : ${computerScore} You lose!`
        }
}
}




