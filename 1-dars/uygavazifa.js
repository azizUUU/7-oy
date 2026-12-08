const words = [
  { word: "apple", hint: "Meva nomi (olma)" },
  { word: "browser", hint: "Internetga kirish dasturi" },
  { word: "keyboard", hint: "Matn terish qurilmasi" },
  { word: "mountain", hint: "Baland tabiiy tepalik yoki tog‘" },
  { word: "library", hint: "Kitoblar saqlanadigan va o‘qiladigan joy" },
  { word: "variable", hint: "Dasturlashda qiymat saqlaydigan o‘zgaruvchi" }
];

const timerEl = document.getElementById("timerEl");
const scoreEl = document.getElementById("scoreEl");
const progressEl = document.getElementById("progressEl");
const hintEl = document.getElementById("hintEl");
const inputEl = document.getElementById("inputEl");
const btnEl = document.getElementById("btnEl");
const resultEl = document.getElementById("resultEl");
const restartBtn = document.getElementById("restartBtn");

let currentIndex = 0;
let score = 0;
let timeLeft = 8;
let timerId = null;

function updateTimerDisplay() {
  timerEl.textContent = timeLeft;
  if (timeLeft <= 3) {
    timerEl.classList.add("timer-danger");
  } else {
    timerEl.classList.remove("timer-danger");
  }
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = 8;
  updateTimerDisplay();

  timerId = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      currentIndex++;
      showWord();
    }
  }, 1000);
}

function showWord() {
  if (currentIndex >= words.length) {
    clearInterval(timerId);
    hintEl.textContent = "O‘yin yakunlandi!";
    progressEl.textContent = `So‘z: ${words.length} / ${words.length}`;
    inputEl.disabled = true;
    btnEl.disabled = true;
    resultEl.textContent = `Natija: ${score} / ${words.length}`;
    restartBtn.style.display = "inline-block";
    return;
  }

  const currentItem = words[currentIndex];
  progressEl.textContent = `So‘z: ${currentIndex + 1} / ${words.length}`;
  hintEl.textContent = `Ta’rif: ${currentItem.hint}`;
  scoreEl.textContent = score;

  inputEl.value = "";
  inputEl.disabled = false;
  btnEl.disabled = false;
  inputEl.focus();

  startTimer();
}

function checkAnswer() {
  if (currentIndex >= words.length) return;

  const userAnswer = inputEl.value.trim().toLowerCase();
  const correctWord = words[currentIndex].word.toLowerCase();

  if (userAnswer === correctWord) {
    score++;
    scoreEl.textContent = score;
  }

  clearInterval(timerId);
  currentIndex++;
  showWord();
}

btnEl.addEventListener("click", checkAnswer);

inputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkAnswer();
  }
});

restartBtn.addEventListener("click", () => {
  clearInterval(timerId);
  currentIndex = 0;
  score = 0;
  scoreEl.textContent = score;
  resultEl.textContent = "";
  restartBtn.style.display = "none";
  showWord();
});

showWord();