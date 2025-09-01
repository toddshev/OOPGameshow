/* Treehouse FSJS Techdegree
 * Project 4 - OOP Game App
 * Phrase.js */

class Phrase {
    constructor(phrase){
        this.phrase = phrase;
    }

    /**
     * Display phrase on game board
     */
    addPhraseToDisplay(){
        const phrase = game.activePhrase.phrase.split('');
        let phraseHTML = "<ul>";
        phrase.forEach(letter => {
            if (letter === ' '){
                phraseHTML += `<li class = "space"> </li>`;
            } else {
                phraseHTML +=`<li class = "letter">${letter.toLowerCase()}</li>`;
            }
        });
        
        phraseHTML += '</ul>';
        phraseDiv.innerHTML = phraseHTML;
    }

    /**
     * Checks if passed letter is in phrase
     * @param (string) letter - letter to check
     * @returns boolean
     */
    checkLetter(letter){
        return this.phrase.includes(letter.toLowerCase());
    }

    /**
     * Displays passed letter on screen if match 
     * @param {string} letter - letter to display 
     */
    showMatchedLetter(letter){
        const lettersArray = phraseDiv.getElementsByTagName('li');
        Array.from(lettersArray).forEach(elem =>{
            if (elem.innerHTML === letter ) {
                elem.classList.add("show");
                elem.classList.remove("letter");
            }
        });
    }     
};