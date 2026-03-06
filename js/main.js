// --- Variables de estado del Juego ---
let magicNumber;
let attemptsCount;
let attemptsHistory;
const MAX_ATTEMPTS = 10;

// Elementos del DOM 
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const feedback = document.getElementById('feedback');
const historyList = document.getElementById('historyList');
const remainingText = document.getElementById('remaining');
const resetBtn = document.getElementById('resetBtn');

// Inicialización al cargar la página
window.onload = initGame;

/**
 * Genera el número aleatorio y resetea la interfaz
 */
function initGame() {
    // Genera número aleatorio entre 1 y 100
    magicNumber = Math.floor(Math.random() * 100) + 1;
    
    // Reiniciar contadores e historial
    attemptsCount = 0;
    attemptsHistory = [];
    
    // Limpiar interfaz
    feedback.textContent = "¡Suerte! Empieza a jugar.";
    feedback.style.color = "inherit";
    historyList.textContent = "0";
    remainingText.textContent = MAX_ATTEMPTS;
    
    guessInput.value = "";
    guessInput.disabled = false;
    guessBtn.disabled = false;
    resetBtn.classList.add('hidden');
    guessInput.focus();
}

/**
 * Valida y procesa el intento del jugador
 */
function handleGuess() {
    const userGuess = parseInt(guessInput.value);

    // Valida que sea un número y esté en rango
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        feedback.textContent = "⚠️ Ingresa un número entre 1 y 100.";
        return;
    }

    attemptsCount++;
    attemptsHistory.push(userGuess);
    
    // Actualizar historial y contador en pantalla
    historyList.textContent = attemptsHistory.join(', ');
    remainingText.textContent = MAX_ATTEMPTS - attemptsCount;

    // Lógica de verificación
    if (userGuess === magicNumber) {
        // Victoria
        feedback.textContent = `¡Felicidades! 🎉 El número era ${magicNumber}.`;
        feedback.style.color = "var(--success)";
        document.body.classList.add('vencedor');
        endGame();
    } else if (attemptsCount >= MAX_ATTEMPTS) {
        // Derrota por intentos agotados
        feedback.textContent = `Game Over. 😢 El número era ${magicNumber}.`;
        feedback.style.color = "var(--error)";
        endGame();
    } else {
        // Pistas (Mayor o Menor)
        feedback.style.color = "var(--primary)";
        if (userGuess < magicNumber) {
            feedback.textContent = "📈 El número es MAYOR.";
        } else {
            feedback.textContent = "📉 El número es MENOR.";
        }
    }

    guessInput.value = "";
    guessInput.focus();
}

/**
 * Deshabilita la entrada y muestra botón de reinicio
 */
function endGame() {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    resetBtn.classList.remove('hidden');
}

// Event Listeners
guessBtn.addEventListener('click', handleGuess);

// Permitir usar la tecla Enter
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleGuess();
});

// Reiniciar el juego
resetBtn.addEventListener('click', initGame);