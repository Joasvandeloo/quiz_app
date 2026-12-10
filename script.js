console.log("Quiz ready");

//screen elements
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
const questions = ["How old are you", "who are you", "do you eat"]
const answers = [true, true, false]
let playerName = "";
let currentIndex = 0;
let correctCount = 0;
let score = 0;
let streak = 0;
let bestScore = 0;
let answered = false;
let results = [];


function checkAnswer(userAnswer)
{
  results[currentIndex] = isCorrect(userAnswer, answers[currentIndex]);
}

//checks answer
function isCorrect(userAnswer, correctAnswer)
{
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
  }
});
