// CONFIGURATION
const ANNIVERSARY_DATE = '2025-02-15'; // YYYY-MM-DD format (Change this!)

// DOM Elements
const lockScreen = document.getElementById('lock-screen');
const proposalScreen = document.getElementById('proposal-screen');
const successScreen = document.getElementById('success-screen');
const anniversaryInput = document.getElementById('anniversary-input');
const errorMessage = document.getElementById('error-message');
const noBtn = document.getElementById('no-btn');

function checkDate() {
    const inputDate = anniversaryInput.value;
    
    if (inputDate === ANNIVERSARY_DATE) {
        lockScreen.classList.add('hidden');
        proposalScreen.classList.remove('hidden');
    } else {
        errorMessage.textContent = "Incorrect date! Try again, my love. 😢";
        errorMessage.style.animation = "shake 0.5s";
        setTimeout(() => errorMessage.style.animation = "", 500);
    }
}

function handleNoClick() {
    noBtn.textContent = "Yes";
    noBtn.style.background = "#ff6b6b"; // Make it look like the Yes button
    
    // Remove the original event listener to prevent infinite loop of changing text
    noBtn.onclick = showSuccess;
    
    // Optional: Swap positions or make it jump (simple text change is less buggy for mobile)
    // For a fun effect, we can just treat it as a Yes button now
}

function showSuccess() {
    proposalScreen.classList.add('hidden');
    successScreen.classList.remove('hidden');
    
    // Trigger confetti
    launchConfetti();
}

function launchConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Add shake animation style dynamically
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
    0% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    50% { transform: translateX(10px); }
    75% { transform: translateX(-10px); }
    100% { transform: translateX(0); }
}`;
document.head.appendChild(style);
