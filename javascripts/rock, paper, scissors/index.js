let result = '';
let you = '';
let computer = '';
let score = JSON.parse(localStorage.getItem('score')) || {
        wins: 0,
        losses: 0,
        ties: 0
    };

updateScore()

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
        computer = computerMove()
        whoWon('rock', computer) 
    } else if (event.key === 'p') {
        computer = computerMove()
        whoWon('paper', computer)
    } else if(event.key === 's') {
        computer = computerMove()
        whoWon('scissors', computer)
    }
})

function computerMove () {
    let Computer = ''
    const random =  Math.random();
    if (random < 1/3) {
        Computer = 'rock';
    } else if (random >= 1 / 3 && random < 2/3) {
        Computer = 'scissors';
    } else {
        Computer = 'paper';
    }

    return Computer
}

let isAutoPlaying =false
let intervalID;

function autoplay( ) {
    whoWon(computerMove(), computerMove())
    if (!isAutoPlaying){
        intervalID = setInterval(() => {
            whoWon(computerMove(), computerMove())
        }, 1000);
        isAutoPlaying = true;
    } else {
        clearInterval(intervalID);
        isAutoPlaying = false;
    }

}

function whoWon (you, computer){
    let result = '';
    if (you === 'rock'){
        if (computer === 'rock'){
            result = 'You tied';
        } else if (computer === 'paper'){
            result = 'You lost';
        } else if (computer === 'scissors'){
            result = 'You won';
        }
    } else if (you === 'paper'){
        if (computer === 'rock'){
            result = 'You won';
        } else if (computer === 'paper'){
            result = 'You tied';
        } else if (computer === 'scissors'){
            result = 'You lost';
        }
    } else if (you === 'scissors'){
        if (computer === 'rock'){
            result = 'You lost';
        } else if (computer === 'paper'){
            result = 'You won';
        } else if (computer === 'scissors'){
            result = 'You tied';
        }
    }

    if (result === 'You won') {
        score.wins += 1;
    } else if (result === 'You lost') {
        score.losses += 1;
    }else if (result === "You tied") {
        score.ties += 1;
    }

    localStorage.setItem('score', JSON.stringify(score));
    
    updateScore()

    document.querySelector('.js-result').innerHTML = `${result}.`

    document.querySelector('.js-moves').innerHTML = `you chose ${you}, the computer chose ${computer}.`
}

// function outcome (you, computer, result){
//     const allah = result === 'You won.' ? 'congarts' : 'Get them next time';
//     console.log(allah);
//     //result === 'You won.' && console.log('You lucky bitch.');
// }

function updateScore() {
    document.querySelector('.js-score').innerHTML = `wins: ${score.wins}, losses: ${score.losses}, ties:${score.ties}`
}