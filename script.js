const words = [
    "HTML",
    "JAVA SCRIPT",
    "ELEFANTE",
    "FRONT END",
    "JAVA",
    "BACK END",
    "CSS",
    "HACKING MONITARIO DO FLOUD EMPRESS",
    "BRUH",
    "OTIMIZACAO",
    "CODIGO"
];
let lives;
let guessedLetters;
let chosenWord;
const wordDiv = document.getElementById("Letters");
const keyboardDiv = document.getElementById("keyboard");
const livesText = document.getElementById("lives");
const restartBtn = document.getElementById("restart");
const message = document.getElementById("message");

function PickRandomWord(){
    return words[Math.floor(Math.random()* words.length)];
}
function disabledAllButtons(){
    document.querySelectorAll(".keyboard button").forEach(btn => btn.disabled = true)
}
function DisplayWords(){
    wordDiv.innerHTML = chosenWord.split("").map(letter => (guessedLetters.includes(letter)? letter:"_"))
    .join("");
}
function CheckGameStatus(){
    if (!wordDiv.innerHTML.includes("_")){
        message.textContent = "A verdadeira vitória é se divertir",
        disabledAllButtons();
    }  
    if (lives <= 0){
        message.textContent = `PERDEU LIXO HAHAHSHSHSHHHHSSHHSSSHSHHSSSAAAAAHAHHAAHAHAHAHAHAH ${chosenWord}`;
        disabledAllButtons();
    }
}
function handleGuess(letter, button){
    button.disabled = true;
    if (chosenWord.includes(letter)){
        guessedLetters.push(letter);
        DisplayWords();
        CheckGameStatus();
    } else{
        lives--
        livesText.textContent = lives
        CheckGameStatus();
    }
}
function CreateKeyboard(){
    keyboardDiv.innerHTML = "";
    const Letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ".split("");
    Letters.forEach(letter => {
        const button = document.createElement("button");
        button.textContent = letter
        button.addEventListener("click", () => handleGuess(letter, button));
        keyboardDiv.appendChild(button)
    });
}
function Init(){
    chosenWord = PickRandomWord();
    guessedLetters = [];
    lives = 5;
    livesText.textContent = lives;
    message.textContent = "";
    CreateKeyboard();
    DisplayWords();
}
Init();