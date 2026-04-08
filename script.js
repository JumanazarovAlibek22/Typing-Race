    // So'zlar banki
    const WORDS = [
        "olma", "anor", "banan", "gilos", "shaftoli", "anjir", "uzum", "tarvuz", "qovun", "nok",
        "kitob", "daftar", "qalam", "ruchka", "sichqoncha", "klaviatura", "monitor", "noutbuk", "telefon", "planshet",
        "quyosh", "oy", "yulduz", "osmon", "bulut", "yomg'ir", "qor", "shamol", "bahor", "kuz",
        "daryo", "tog'", "o'rmon", "gul", "bog'", "maktab", "universitet", "sinf", "o'qituvchi", "talaba",
        "mashina", "samolyot", "poyezd", "velosiped", "avtobus", "uy", "oshxona", "deraza", "musiqa", "kino"
    ];

    // O'yin o'zgaruvchilari
    let gameActive = false;
    let playerScore = 0;
    let botScore = 0;
    let timeLeft = 60;
    let timerInterval = null;
    let botInterval = null;
    let currentWord = "";

    // G'alaba uchun kerakli ball
    const WIN_SCORE = 15;

    // DOM elementlari
    const playerScoreEl = document.getElementById("playerScore");
    const botScoreEl = document.getElementById("botScore");
    const playerProgress = document.getElementById("playerProgress");
    const botProgress = document.getElementById("botProgress");
    const timerEl = document.getElementById("countdownTimer");
    const currentWordEl = document.getElementById("currentWord");
    const userInput = document.getElementById("userInput");
    const statusMsg = document.getElementById("gameStatusMsg");

    // Progressni yangilash
    function updateProgress() {
        playerScoreEl.textContent = playerScore;
        botScoreEl.textContent = botScore;
        let playerPercent = Math.min(100, (playerScore / WIN_SCORE) * 100);
        let botPercent = Math.min(100, (botScore / WIN_SCORE) * 100);
        playerProgress.style.width = playerPercent + "%";
        botProgress.style.width = botPercent + "%";
    }

    // Tasodifiy so'z olish
    function getRandomWord() {
        return WORDS[Math.floor(Math.random() * WORDS.length)];
    }

    // Yangi so'z o'rnatish
    function setNewWord() {
        if (!gameActive) return;
        currentWord = getRandomWord();
        currentWordEl.textContent = currentWord;
        userInput.value = "";
        userInput.focus();
    }

    // O'yin tugaganligini tekshirish
    function checkGameOver() {
        if (!gameActive) return true;

        if (playerScore >= WIN_SCORE) {
            gameActive = false;
            stopGame();
            statusMsg.innerHTML = "🏆 TABRIKLAYMAN! SIZ G'OLIB BO'LDINGIZ! 🏆";
            currentWordEl.textContent = "🎉 VICTORY! 🎉";
            userInput.disabled = true;
            return true;
        }
        else if (botScore >= WIN_SCORE) {
            gameActive = false;
            stopGame();
            statusMsg.innerHTML = "💀 BOT G'OLIB BO'LDI! QAYTA URUNING 💀";
            currentWordEl.textContent = "🤖 BOT WINS 🤖";
            userInput.disabled = true;
            return true;
        }
        else if (timeLeft <= 0) {
            gameActive = false;
            stopGame();
            if (playerScore > botScore) {
                statusMsg.innerHTML = "⏰ VAQT TUGADI! LEKIN SIZ KO'PROQ BALL TO'PLADINGIZ - G'OLIB SIZ! 🎉";
            } else if (playerScore === botScore) {
                statusMsg.innerHTML = "⏰ VAQT TUGADI! DURRANG! BOT G'OLIB DEB HISOBLANADI 🤖";
            } else {
                statusMsg.innerHTML = "⏰ VAQT TUGADI! BOT G'OLIB BO'LDI! QAYTA URUNING 💀";
            }
            currentWordEl.textContent = "⏰ TIME'S UP ⏰";
            userInput.disabled = true;
            return true;
        }
        return false;
    }

    // O'yinni to'xtatish
    function stopGame() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
        if (botInterval) {
            clearInterval(botInterval);
            botInterval = null;
        }
    }

    // Botga ball qo'shish
    function addBotPoint() {
        if (!gameActive) return;
        botScore++;
        updateProgress();
        statusMsg.innerHTML = "🤖 Bot so'zni yozdi! +1 ball 🤖";
        setTimeout(() => {
            if (gameActive) statusMsg.innerHTML = "✍️ Sizning navbatingiz! Tez yozing!";
        }, 800);
        
        if (!checkGameOver()) {
            setNewWord();
        }
    }

    // O'yinchiga ball qo'shish
    function addPlayerPoint() {
        if (!gameActive) return;
        playerScore++;
        updateProgress();
        statusMsg.innerHTML = "✅ TO'G'RI! +1 ball! ✅";
        setTimeout(() => {
            if (gameActive) statusMsg.innerHTML = "⚡ Davom eting! Keyingi so'z!";
        }, 800);
        
        if (!checkGameOver()) {
            setNewWord();
        }
    }

    // Botning harakati (so'z yozish)
    function botAction() {
        if (!gameActive) return;
        
        // Bot joriy so'zni "yozadi"
        const wordToType = currentWord;
        if (!wordToType) return;
        
        // Bot har doim to'g'ri yozadi (AI)
        // Ammo vaqt oralig'i bilan (0.5 - 1.2 sekund)
        let botDelay = Math.random() * 700 + 500; // 500-1200ms
        
        setTimeout(() => {
            if (gameActive && currentWord === wordToType) {
                addBotPoint();
            }
        }, botDelay);
    }

    // Bot siklini boshlash (har 1.2 sekundda yangi urinish)
    function startBotLoop() {
        if (botInterval) clearInterval(botInterval);
        
        botInterval = setInterval(() => {
            if (gameActive) {
                botAction();
            }
        }, 6000); // Har 0.60 sekundda bot yozishga harakat qiladi
    }

    // Taymer boshlash
    function startTimer() {
        if (timerInterval) clearInterval(timerInterval);
        
        timerInterval = setInterval(() => {
            if (!gameActive) return;
            
            if (timeLeft <= 1) {
                timeLeft = 0;
                timerEl.textContent = "0";
                checkGameOver();
            } else {
                timeLeft--;
                timerEl.textContent = timeLeft;
            }
        }, 1000);
    }

    // Yangi o'yin boshlash
    function startNewGame() {
        // To'xtatish
        stopGame();
        
        // Qayta o'rnatish
        gameActive = true;
        playerScore = 0;
        botScore = 0;
        timeLeft = 60;
        
        // UI yangilash
        updateProgress();
        timerEl.textContent = "60";
        userInput.disabled = false;
        userInput.value = "";
        
        // Yangi so'z
        currentWord = getRandomWord();
        currentWordEl.textContent = currentWord;
        
        statusMsg.innerHTML = "🎮 O'YIN BOSHLANDI! BOTGA QARSHI POYGA! TEZ YOZING! 🎮";
        userInput.focus();
        
        // Taymer va botni ishga tushirish
        startTimer();
        startBotLoop();
        
        // Input event listener
    }

    // Reset (o'yinni to'xtatib, statistikani nolga tushiradi)
    function resetGame() {
        stopGame();
        gameActive = false;
        playerScore = 0;
        botScore = 0;
        timeLeft = 60;
        updateProgress();
        timerEl.textContent = "60";
        currentWord = getRandomWord();
        currentWordEl.textContent = currentWord;
        userInput.value = "";
        userInput.disabled = false;
        statusMsg.innerHTML = "🔄 O'yin to'xtatildi. 'Yangi O'yin' bilan boshlang!";
    }

    // O'yinchi so'z yuborganida
    function handleSubmit() {
        if (!gameActive) {
            statusMsg.innerHTML = "O'yin faol emas! 'Yangi O'yin' tugmasini bosing!";
            userInput.value = "";
            return;
        }
        
        const typed = userInput.value.trim();
        if (typed === "") return;
        
        if (typed === currentWord) {
            addPlayerPoint();
        } else {
            statusMsg.innerHTML = `❌ XATO! Siz "${typed}" yozdingiz. To'g'ri so'z: "${currentWord}" ❌`;
            userInput.value = "";
            userInput.focus();
            setTimeout(() => {
                if (gameActive) statusMsg.innerHTML = "📝 Qaytadan urunib ko'ring!";
            }, 1200);
            return;
        }
        
        userInput.focus();
    }

    // Event listenerlar
    document.getElementById("newGameBtn").addEventListener("click", startNewGame);
    document.getElementById("resetBtn").addEventListener("click", resetGame);
    
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
        }
    });

    // Boshlang'ich holat
    resetGame();