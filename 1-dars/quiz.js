const words = [
  { word: "apple", hint: "Meva nomi (olma)" },
  { word: "browser", hint: "Internetga kirish dasturi" },
  { word: "keyboard", hint: "Matn kiritadigan qurilma" },
  { word: "SSD", hint: "Kompyuterni xotirasi" },
  { word: "PowerPoint", hint: "Qaysi ilovadan prezentatsiya yaratsa boladi?" },
  { word: "CSS", hint: "Nimadi web-saytdagi stilni tog'illash mumkin?" }
];

let i = 0;
let score = 0;
let timeLeft = 10;
let timerId;

const gameContainer = document.getElementById("gameContainer");
const resultContainer = document.getElementById("resultContainer");
const resultText = document.getElementById("resultText");

const questionEl = document.getElementById("question");
const timerEl = document.getElementById("timer");
const inputEl = document.getElementById("answerInput");
const btnEl = document.getElementById("submitBtn");
const restartBtnEl = document.getElementById("restartBtn");

function showQuestion() {
  clearInterval(timerId);

  if (i === words.length) {
    gameContainer.style.display = "none";
    resultContainer.style.display = "block";
    resultText.textContent = `O'yin tugadi! Natija: ${score}/${words.length}`;
    return;
  }

  questionEl.textContent = words[i].hint;
  inputEl.value = "";
  inputEl.focus();

  timeLeft = 10;
  timerEl.textContent = timeLeft;
  timerEl.style.color = "black";

  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

  
    if (timeLeft <= 3) {
      timerEl.style.color = "red";
    }

    if (timeLeft <= 0) {
      clearInterval(timerId);
      i++;
      showQuestion();
    }
  }, 1000);
}

btnEl.addEventListener("click", () => {
  const answer = inputEl.value.trim();
  if (answer.toLowerCase() === words[i].word.toLowerCase()) {
    score++;
  }
  i++;
  showQuestion();
});

restartBtnEl.addEventListener("click", () => {
  i = 0;
  score = 0;
  resultContainer.style.display = "none";
  gameContainer.style.display = "block";
  showQuestion();
});

showQuestion();