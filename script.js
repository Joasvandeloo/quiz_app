console.log("Quiz ready");

//screen elements
const title = document.getElementById("title");
const startScreen = document.getElementById("start-screen");
const nameInput = document.getElementById("name-input");
const startButton = document.getElementById("start-button");
const startMessage = document.getElementById("start-message");
const quizScreen = document.getElementById("quiz-screen");
const progress = document.getElementById("progress");
const question = document.getElementById("question");
const trueButton = document.getElementById("true-button");
const falseButton = document.getElementById("false-button");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const nextButton = document.getElementById("next-button");
const resultScreen = document.getElementById("result-screen");
const bestScoreDisplay = document.getElementById("best-score");
const answerList = document.getElementById("answer-list");
const againButton = document.getElementById("again-button");

//game var's
const questions = ["yes", "no", "yes", "no", "yes", "no", "yes", "no", ]
const answers = [true, false, true, false, true, false, true, false,]
let playerName = "";
let currentIndex = 0;
let correctCount = 0;
let score = 0;
let streak = 0;
let bestScore = 0;
let answered = false;
let results = [];

//compares the answers with the isCorrct function
function checkAnswer(userAnswer)
{
  answered = true;
  if (isCorrect(userAnswer, answers[currentIndex]) == true) {
    results[currentIndex] = true;
    streak = streak + 1;
    feedback.classList.add("correct");
    feedback.textContent = "true";
    console.log("correct");
    if (streak > 2) {
      score = score + 15;
      scoreDisplay.textContent = "score: " + score;
    }
    else {
      score = score + 10;
      scoreDisplay.textContent = "score: " + score;
    }
  }
  else {
    streak = 0;
    results[currentIndex] = false;
    feedback.classList.add("wrong");
    console.log("incorrect");
    feedback.textContent = "false";
    scoreDisplay.textContent = "score: " + score;
  }
}

//checks answer
function isCorrect(userAnswer, correctAnswer)
{
  //console.log(userAnswer, typeof userAnswer);
  //console.log(correctAnswer, typeof correctAnswer);
  if (userAnswer === correctAnswer) {
    return true;
  }
  else {
    return false;
  }
}

//handles question
function showQuestion()
{
  progress.textContent = "question " + (currentIndex + 1) + " out of 8";
  question.textContent = questions[currentIndex];
  answered = false;
  feedback.removeAttribute("class");
  feedback.textContent = "";
}

//handles start button
startButton.addEventListener("click", (event) => {
  console.log("button clicked")
  if (nameInput.value == "")  {
    startMessage.textContent = "please put your name in!"
  }
  else {
    playerName = nameInput.value;
    console.log(playerName)
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
    title.textContent = "good luck " + playerName;
  }
});

//listens for inputs true and false button
trueButton.addEventListener("click", (event) => {
  if (answered == false) {
    checkAnswer(true);
  }
})

falseButton.addEventListener("click", (event) => {
  if (answered == false) {
    checkAnswer(false);
  }
})

//listens input next button
nextButton.addEventListener("click", (event) => {
  if (answered == true) {
    currentIndex = currentIndex + 1;
    showQuestion();
  }
})
