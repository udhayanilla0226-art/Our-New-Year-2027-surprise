// This is a simple surprise gate, not secure password protection.
const SECRET_PASSWORD = "siddhunila";

const questions = [
  "Unakku enna evlo pudikkum? Oru vela naan un life-la varama irundhirundha nee enna panniruppa?",
  "Indha 2027-la nee enkitta enna solla nenaikkira?",
  "2026-la edhavadhu oru vishayathukku enkitta sorry or thanks sollanum-na enna solluva?",
  "Naan un life-la vandhadhukku appuram un life-la enna change aachu-nu nee nenaikkira?",
  "Oru naal naan un pakkathula forever irukka poren-nu guarantee kedacha, enkitta first enna solluva?",
  "Indha 2027-la nammaloda long distance finish aaga poradhu pathi enna nenaikkira?",
  "Enna nee meet pannumbodhu enakku oru gift kodukkanum-na nee enna koduppa?",
  "Tell something about me?",
  "Indha 2026-la enkitta nee hide pannina feelings edhavadhu irukka?",
  "Enna evlo love panra-nu ore vaarthaila sollanum-na en appa-kitta enna solluva?"
];

const gate = document.getElementById("gate");
const questionScreen = document.getElementById("questions");
const reveal = document.getElementById("reveal");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const questionText = document.getElementById("questionText");
const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");
const answerInput = document.getElementById("answerInput");
const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");
let currentQuestion = 0;
const answers = Array(questions.length).fill("");

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value.trim().toLowerCase() === SECRET_PASSWORD) {
    gate.classList.add("hidden");
    questionScreen.classList.remove("hidden");
    renderQuestion();
  } else {
    passwordError.textContent = "Not quite! Try our secret word again ❤️";
    passwordInput.value = "";
  }
});

function renderQuestion() {
  questionText.textContent = questions[currentQuestion];
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  answerInput.value = answers[currentQuestion];
  backButton.style.visibility = currentQuestion === 0 ? "hidden" : "visible";
  nextButton.textContent = currentQuestion === questions.length - 1 ? "Finish ❤️" : "Next ❤️";
}

nextButton.addEventListener("click", () => {
  answers[currentQuestion] = answerInput.value.trim();
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    questionScreen.classList.add("hidden");
    reveal.classList.remove("hidden");
    celebrate();
    ["letter", "memories", "music", "footer"].forEach(id => document.getElementById(id).classList.remove("hidden"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

backButton.addEventListener("click", () => {
  answers[currentQuestion] = answerInput.value.trim();
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});


// Extra decorations: floating hearts, countdown, envelope and celebration.
const floatingLayer = document.getElementById("floatingLayer");
function addFloatingHeart() {
  if (!floatingLayer) return;
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${14 + Math.random() * 22}px`;
  heart.style.animationDuration = `${7 + Math.random() * 6}s`;
  floatingLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}
setInterval(addFloatingHeart, 900);

const countdown = document.getElementById("countdown");
function updateCountdown() {
  if (!countdown) return;
  const target = new Date("2027-01-01T00:00:00+05:30").getTime();
  const distance = target - Date.now();
  if (distance <= 0) { countdown.textContent = "Happy New Year 2027! ♡"; return; }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  countdown.textContent = `${days}d  ${hours}h  ${minutes}m  ${seconds}s`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

const openLetterButton = document.getElementById("openLetter");
const envelopeWrap = document.getElementById("envelopeWrap");
const letterContent = document.getElementById("letterContent");
if (openLetterButton) {
  openLetterButton.addEventListener("click", () => {
    envelopeWrap.classList.add("opened");
    openLetterButton.textContent = "Letter opened ♡";
    openLetterButton.disabled = true;
    setTimeout(() => letterContent.classList.add("show"), 450);
  });
}

function celebrate() {
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = ["#d5baf2", "#f2b8d8", "#fff0b8", "#c8e6df"][i % 4];
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    piece.style.animationDuration = `${2.5 + Math.random() * 2}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5500);
  }
}
