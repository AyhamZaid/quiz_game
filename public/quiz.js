// Quiz questions and translations are now loaded from questions.js
// This keeps the code clean and makes it easier to update questions

let currentQuestionIndex = 0;
let totalScore = 0;
let currentLang = 'ar';
let currentTranslation = translations.ar;
let userData = {};

// Initialize quiz
function initQuiz() {
    // Get language from localStorage
    currentLang = localStorage.getItem('quizLanguage') || 'ar';
    currentTranslation = translations[currentLang];

    // Get user data from localStorage
    const storedUserData = localStorage.getItem('quizUserData');
    if (storedUserData) {
        userData = JSON.parse(storedUserData);
    }

    // Set document direction and language
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    // Update UI text
    document.getElementById('game-title').textContent = currentTranslation.ui.title;
    document.getElementById('game-subtitle').textContent = currentTranslation.ui.subtitle;
    document.getElementById('save-btn-text').textContent = currentTranslation.ui.saveButton;
    document.getElementById('restart-btn').textContent = currentTranslation.ui.restartButton;

    // Load mute preference
    const savedMuteState = localStorage.getItem('quizSoundMuted');
    if (savedMuteState === 'true') {
        soundSystem.setMute(true);
        updateMuteButton(true);
    } else {
        // Start background music if not muted
        if (window.soundSystem) {
            soundSystem.playBackgroundMusic();
        }
    }

    loadQuestion();
}

function loadQuestion() {
    const q = currentTranslation.questions[currentQuestionIndex];
    const questionNumber = currentQuestionIndex + 1;
    const totalQuestions = currentTranslation.questions.length;
    const progressPercent = (questionNumber / totalQuestions) * 100;

    // Update progress
    document.getElementById('progress-text').innerText =
        `${currentTranslation.ui.questionLabel} ${questionNumber} ${currentTranslation.ui.of} ${totalQuestions}`;
    document.getElementById('score-indicator').innerText =
        `${currentTranslation.ui.points} ${totalScore}`;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;

    // Update question
    document.getElementById('question-number').innerText =
        `${currentTranslation.ui.questionLabel} ${questionNumber}`;
    document.getElementById('question-text').innerText = q.question;

    // Create answer buttons
    const optionsDiv = document.getElementById('options-area');
    optionsDiv.innerHTML = '';

    q.answers.forEach((ans, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.innerHTML = `<span>${ans.text}</span>`;
        btn.onclick = () => selectAnswer(ans.value, btn);

        // Add hover sound effect
        btn.onmouseenter = () => {
            if (window.soundSystem) {
                soundSystem.playHover();
            }
        };

        // Stagger animation
        setTimeout(() => {
            btn.style.animation = 'slideInRight 0.5s ease-out';
        }, index * 100);

        optionsDiv.appendChild(btn);
    });
}

function selectAnswer(value, button) {
    // Play selection sound
    if (window.soundSystem) {
        soundSystem.playSelect();
    }

    // Disable all buttons
    const allButtons = document.querySelectorAll('.answer-btn');
    allButtons.forEach(btn => btn.style.pointerEvents = 'none');

    // Animate selected button
    button.style.transform = 'scale(1.05)';
    button.style.boxShadow = '0 8px 32px rgba(255, 121, 0, 0.3)';

    // Add score
    totalScore += value;

    // Move to next question after delay
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentTranslation.questions.length) {
            // Play transition sound
            if (window.soundSystem) {
                soundSystem.playTransition();
            }
            loadQuestion();
        } else {
            showResult();
        }
    }, 600);
}

function showResult() {
    // Play celebration sound
    if (window.soundSystem) {
        soundSystem.playCelebration();
    }

    // Hide quiz area
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('result-area').classList.remove('hidden');

    // Display score
    document.getElementById('score-display').innerText = totalScore;
    document.getElementById('points-label').innerText = currentTranslation.ui.pointsLabel;

    // Determine profile
    let profile;
    if (totalScore <= 2) {
        profile = currentTranslation.profiles.beginner;
    } else if (totalScore <= 4) {
        profile = currentTranslation.profiles.interested;
    } else {
        profile = currentTranslation.profiles.expert;
    }

    document.getElementById('profile-title').innerText = profile.title;
    document.getElementById('profile-desc').innerText = profile.desc;

    // Display user information
    document.getElementById('display-name').innerText = userData.name || '';
    document.getElementById('display-email').innerText = userData.email || '';
    document.getElementById('display-phone').innerText = userData.phone || '';
    document.getElementById('display-name-label').innerText = currentTranslation.ui.displayNameLabel;
    document.getElementById('display-email-label').innerText = currentTranslation.ui.displayEmailLabel;
    document.getElementById('display-phone-label').innerText = currentTranslation.ui.displayPhoneLabel;

    // Set achievement badge
    const badgeElement = document.getElementById('achievement-badge');
    badgeElement.src = `../.gemini/antigravity/brain/35827e22-1023-4f17-bdff-53efef844a35/achievement_badges_1764503676664.png`;
    badgeElement.alt = profile.title;

    // Trigger confetti
    createConfetti();
}

function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#FF7900', '#9B59B6', '#3498DB', '#F1C40F', '#2ECC71'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(confetti);

        // Remove after animation
        setTimeout(() => confetti.remove(), 5000);
    }
}

function saveResult() {
    const resultData = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        score: totalScore,
        profile: document.getElementById('profile-title').innerText,
        date: new Date().toISOString(),
        language: currentLang
    };

    fetch('/api/save-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resultData)
    })
        .then(res => res.json())
        .then(data => {
            // Play success sound
            if (window.soundSystem) {
                soundSystem.playSuccess();
            }
            document.getElementById('save-msg').innerText = currentTranslation.ui.saveSuccess;
            document.getElementById('save-btn').disabled = true;
            document.getElementById('save-btn').style.opacity = '0.5';
        })
        .catch(error => {
            document.getElementById('save-msg').innerText = currentTranslation.ui.saveError;
            document.getElementById('save-msg').style.color = '#e74c3c';
        });
}

function restartQuiz() {
    // Play click sound
    if (window.soundSystem) {
        soundSystem.playClick();
    }

    // Navigate back to home page
    window.location.href = 'index.html';
}

// Sound toggle
function toggleSound() {
    const isMuted = soundSystem.toggleMute();
    localStorage.setItem('quizSoundMuted', isMuted);
    updateMuteButton(isMuted);

    if (!isMuted) {
        soundSystem.playClick();
        // Restart background music when unmuting
        soundSystem.playBackgroundMusic();
    }
}

function updateMuteButton(isMuted) {
    const btn = document.getElementById('mute-btn');
    btn.textContent = isMuted ? '🔇' : '🔊';
}

// Start the quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    initQuiz();
});
