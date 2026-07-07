// ===========================
// Get Elements
// ===========================

const completionScreen = document.getElementById("completionScreen");

const toggleIngredientsBtn = document.getElementById("toggleIngredients");
const ingredients = document.getElementById("ingredients");

const toggleStepsBtn = document.getElementById("toggleSteps");
const steps = document.getElementById("steps");

const startCookingBtn = document.getElementById("startCooking");
const nextStepBtn = document.getElementById("nextStep");

const progressBar = document.getElementById("progressBar");
const timer = document.getElementById("timer");

const successSound = document.getElementById("successSound");

const stepItems = document.querySelectorAll("#steps li");

// ===========================
// Show / Hide Ingredients
// ===========================

toggleIngredientsBtn.addEventListener("click", () => {

    if (ingredients.style.display === "block") {
        ingredients.style.display = "none";
        toggleIngredientsBtn.textContent = "Show Ingredients";
    } else {
        ingredients.style.display = "block";
        toggleIngredientsBtn.textContent = "Hide Ingredients";
    }

});

// ===========================
// Show / Hide Steps
// ===========================

toggleStepsBtn.addEventListener("click", () => {

    if (steps.style.display === "block") {
        steps.style.display = "none";
        toggleStepsBtn.textContent = "Show Steps";
    } else {
        steps.style.display = "block";
        toggleStepsBtn.textContent = "Hide Steps";
    }

});

// ===========================
// Cooking Steps
// ===========================

let currentStep = -1;

startCookingBtn.addEventListener("click", () => {

    steps.style.display = "block";
    toggleStepsBtn.textContent = "Hide Steps";

    stepItems.forEach(step => step.classList.remove("active-step"));

    currentStep = 0;

    stepItems[currentStep].classList.add("active-step");

    updateProgress();

    startTimer();

});

// ===========================
// Next Step
// ===========================

nextStepBtn.addEventListener("click", () => {

    if (currentStep < stepItems.length - 1) {

        stepItems[currentStep].classList.remove("active-step");

        currentStep++;

        stepItems[currentStep].classList.add("active-step");

        updateProgress();

    } else {

        progressBar.style.width = "100%";

        completionScreen.classList.add("show");

        successSound.play();

    }

});

// ===========================
// Progress Bar
// ===========================

function updateProgress() {

    let progress = ((currentStep + 1) / stepItems.length) * 100;

    progressBar.style.width = progress + "%";

}

// ===========================
// Countdown Timer
// ===========================

let totalSeconds = 45 * 60;

let timerStarted = false;

function startTimer() {

    if (timerStarted) return;

    timerStarted = true;

    let countdown = setInterval(() => {

        if (totalSeconds <= 0) {

            clearInterval(countdown);

            timer.textContent = "Done!";

            return;

        }

        totalSeconds--;

        let minutes = Math.floor(totalSeconds / 60);

        let seconds = totalSeconds % 60;

        timer.textContent =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    }, 1000);

}