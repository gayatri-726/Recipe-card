const toggleBtn = document.getElementById("toggleIngredients");
const ingredients = document.getElementById("ingredients");
const startBtn = document.getElementById("startCooking");
const nextBtn = document.getElementById("nextStep");
const steps = document.querySelectorAll(".step");
const progress = document.getElementById("progress");
const timerEl = document.getElementById("timer");
const timeEl = document.getElementById("time");
const printBtn = document.getElementById("printRecipe");

let currentStep = 0;
let countdown;
let totalTime = 30 * 60; // 30 mins for cooking timer

// Toggle Ingredients
toggleBtn.addEventListener("click", () => {
  ingredients.classList.toggle("hidden");
  toggleBtn.textContent = ingredients.classList.contains("hidden")
    ? "Show Ingredients"
    : "Hide Ingredients";
});

// Start Cooking
startBtn.addEventListener("click", () => {
  steps[0].classList.remove("hidden");
  startBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
  currentStep = 0;
  progress.style.width = '${100 / steps.length}%';

  // Start Timer
  timerEl.classList.remove("hidden");
  startTimer(totalTime);
});

// Next Step
nextBtn.addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    currentStep++;
    steps[currentStep].classList.remove("hidden");
    progress.style.width = '${((currentStep + 1) / steps.length) * 100}%';
  } else {
    nextBtn.textContent = "Done!";
    clearInterval(countdown);
    timerEl.textContent = "Cooking Finished!";
  }
});

// Timer Function
function startTimer(duration) {
  let timer = duration;
  countdown = setInterval(() => {
    let minutes = parseInt(timer / 60, 10);
    let seconds = parseInt(timer % 60, 10);

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    timeEl.textContent = minutes + ":" + seconds;

    if (--timer < 0) {
      clearInterval(countdown);
      timerEl.textContent = "Time's Up!";
    }
  }, 1000);
}
printBtn.addEventListener("click", () => {
  window.print();
});