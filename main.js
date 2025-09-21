// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";
// Get Array From Letters
let lettersArray = Array.from(letters);
// Select Letters Container
let lettersContainer = document.querySelector(".letters");
// Generate Letters
lettersArray.forEach((letter) => {
  //Create span
  let span = document.createElement("span");
  // Create Letter Text Node
  let theletter = document.createTextNode(letter);
  // Append The Lettter To Span
  span.appendChild(theletter);
  // Add Class On Span
  span.classList = "letter-box";
  // Append Span To The Letters Container
  lettersContainer.appendChild(span);
});
// Objects Of Words + Categories
const words = {
  programming: [
    "php",
    "javascript",
    "go",
    "scala",
    "fortran",
    "java",
    "mysql",
    "python",
  ],
  movies: [
    "prestige",
    "Inception",
    "Interstellar",
    "whiplash",
    "Memento",
    "Coco",
    "Up",
  ],
  people: [
    "Albert Einstein",
    "Hitchcock",
    "Alexander",
    "Cleopatra",
    "Mahatma Ghandi",
  ],
  countries: ["Syria", "Pelestine", "Yemen", "Egypt", "Qatar", "Bahrain"],
};
// Get Random Property
let allKeys = Object.keys(words);
let randomProprtyNum = Math.floor(Math.random() * allKeys.length);
// Category
let randomProprtyName = allKeys[randomProprtyNum];
// Category Words
let randomProprtyValue = words[randomProprtyName];
let randomValueNumber = Math.floor(Math.random() * randomProprtyValue.length);
// The Choosen Word
let randomValueName = randomProprtyValue[randomValueNumber];
// Set Category Info
document.querySelector(".game-info .category span").innerHTML =
  randomProprtyName;
// Select Letters Guess Container
let lettersGuessContainer = document.querySelector(".letters-guess");
// Convert choosen Word To Array
let lettersAndSpace = Array.from(randomValueName);
// Create Spans Depend On Letters Of Choosen Word
lettersAndSpace.forEach((letter) => {
  // Create Empty Span
  let emptySapn = document.createElement("span");
  // If Letter Have Space
  if (letter === " ") {
    // Add Class To Span
    emptySapn.classList = "with-space";
  }
  // Append Spans To Letters Guess Container
  lettersGuessContainer.appendChild(emptySapn);
});
// Select Guess Spans
let guessSpans = document.querySelectorAll(".letters-guess span");
// Set Wrong Attempts
let wrongAttempts = 0;
// Select The Draw Element
let theDraw = document.querySelector(".hangman-draw");

// Handle Clicking on Letters
document.addEventListener("click", (e) => {
  // Set The Choose Status
  let theStatus = false;
  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");
    // Get Clicked Letter
    let theClickedLetter = e.target.innerHTML.toLowerCase();
    // The Choosen Word
    let theChoosenWord = Array.from(randomValueName.toLowerCase());
    theChoosenWord.forEach((wordletter, wordIndex) => {
      // If The Clicked Letter Equal To One Of The Choosen Word Letter
      if (theClickedLetter == wordletter) {
        // Set Status To Correct
        theStatus = true;
        // Loop On All Guess Span
        guessSpans.forEach((span, spanIndex) => {
          if (wordIndex === spanIndex) {
            span.innerHTML = theClickedLetter;
          }
        });
      }
    });
    // If The Letter Is Wrong
    if (theStatus !== true) {
      // Increase The Wrong Attempts
      wrongAttempts++;
      // Add Class Wrong On The Draw Element
      theDraw.classList.add(`wrong-${wrongAttempts}`);
      if (wrongAttempts === 8) {
        endGame();
        lettersContainer.classList.add("finished");
      }
    }
  }
});
function endGame() {
  // Create Popup Div
  let div = document.createElement("div");
  // Create Text
  let divText = document.createTextNode(
    `Game Over, The Word Is ${randomValueName}`
  );
  // Append text To Div
  div.appendChild(divText);
  // Add Class On Div
  div.className = "popup";
  // Append To The Body
  document.body.appendChild(div);
}
// [1] congrats On scucss + How Many Wrong Attemp
function win() {
  let div = document.createElement("div");
  let divText = document.createTextNode(
    `You Win ,You Have ${wrongAttempts} Wrong Attempts`
  );
  div.appendChild(divText);
  div.className = "win";
  document.body.appendChild(div);
}
/*
[2] Json Object 
*/
