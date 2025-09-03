/* Treehouse FSJS Techdegree
 * Project 4 - OOP Game App
 * Game.js */

class Game {
    constructor(){
        this.missed = 0;
        this.phrases = [
            new Phrase('of all the things i have lost i miss my mind the most'),
            new Phrase('get busy living or get busy dying'),
            new Phrase('challenge accepted'),
            new Phrase('panera is overpriced hospital food'),
            new Phrase('i will get enough sleep when i am dead')
        ];
        this.activePhrase = null;
    }

    /**
     * Begins game by selecting a random phrase and displaying it
     */
    startGame(){
        this.resetBoard();
        startButton.innerHTML = "Start Game";
        overlayDiv.style.display = 'none';
        this.activePhrase = this.getRandomPhrase();
        this.activePhrase.addPhraseToDisplay();
    }

    /**
     * Selects random phrase from phrases array
     * @returns {Object} Phrase object chosen to be used
     */
    getRandomPhrase(){
        const randomIndex = Math.floor(Math.random() * this.phrases.length);
        return this.phrases[randomIndex];
    }

    handleInteraction(button){
        if (this.activePhrase.checkLetter(button.innerHTML)){
            button.classList.add('chosen');
            this.activePhrase.showMatchedLetter(button.innerHTML);
        }else {
            button.classList.add('wrong');
            this.removeLife();
        }
        button.disabled = true;
        if (this.checkForWin()) {
            this.gameOver(this.checkForWin);
        };
    }

    /**
     * Increases value of missed property
     * Removes life from scoreboard
     * Checks if player has remaining lives and
     * ends game if appropriate
     */
    removeLife(){
       triesArray[this.missed].firstChild.setAttribute('src', "images/lostHeart.png");
        this.missed++;
        if (this.missed === 5){
            this.gameOver(false);
        }
    }

    /**
     * Checks for winning move
     * @returns {boolean} 
     */
    checkForWin(){
        const lettersArray = phraseDiv.getElementsByTagName('li');
        let result = true;
        for (let i = 0; i < lettersArray.length; i++){
            if (lettersArray[i].className === "letter") {
                result = false;
            }
        }
        return result;
    }

    /**
     * Displays game over message
     * @param {boolean} gameWon 
     */
    gameOver(gameWon){
        const win = 'Congratulations.  You have solved the phrase.';
        const lose = "I am sorry, you have lost this round.";
        overlayDiv.style.display = 'block';

        if (gameWon) {
            gameOverMsg.innerHTML = win;
            overlayDiv.classList = "win";
            startButton.innerHTML = "Play Again";
        } else {
            gameOverMsg.innerHTML = lose;
            overlayDiv.classList = "lose";
            startButton.innerHTML = "Try Again";
        }    
    }

    /**
     * Resets board after each round
     */
    resetBoard(){
        phraseDiv.innerHTML = '';
        if (startButton.innerHTML === "Try Again"){
            startButton.innerHTML = "Start Game";
        }

        Array.from(document.getElementsByClassName('key')).forEach( elem =>{
            elem.disabled = false;
            elem.classList = "key";
        });
    
        Array.from(triesArray).map(elem => {
            elem.firstChild.setAttribute('src',"images/liveHeart.png");
        });
    }
}