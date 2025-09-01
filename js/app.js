/* Treehouse FSJS Techdegree
 * Project 4 - OOP Game App
 * app.js */

const startButton = document.getElementById('btn__reset');
const overlayDiv = document.getElementById('overlay');
const phraseDiv = document.getElementById('phrase');
const scoreboardDiv = document.getElementById('scoreboard');
const triesArray = document.querySelectorAll('.tries');
const gameOverMsg = document.getElementById('game-over-message');
const keyboardDiv = document.getElementById('qwerty');
const lettersArray = document.getElementsByClassName('letter');
let game;

startButton.addEventListener("click", (e)=> {
    game = new Game();
    game.startGame();
    console.log(game.activePhrase.phrase); 
});
/**
 * Second event listener for "start game" allowing user to hit enter on keyboard
 */
document.addEventListener("keyup", (e)=> {
    if (e.key === 'Enter'){
        game = new Game();
        game.startGame(); 
    }
});

keyboardDiv.addEventListener("click", (e) =>{
    if (e.target.tagName === "BUTTON") {
        game.handleInteraction(e.target);
    }
});

/**
 * Second event listener for keyboard rows to allow physical keyboard
 * Checks that key is alpha char
 * Matches keyup value to equivalent button element
 */
document.addEventListener("keyup", (e) =>{
    if (/^[a-zA-Z]$/.test(e.key)){
        const keyButtonArray = Array.from(keyboardDiv.querySelectorAll('.key'));
        keyButtonArray.forEach(btn =>{
            if (btn.innerHTML === e.key.toLowerCase()){
                game.handleInteraction(btn);
            }        
        });
    }
});
