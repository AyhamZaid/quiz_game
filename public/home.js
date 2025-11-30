// Language and translations
let selectedLanguage = 'ar';

const translations = {
    ar: {
        title: '🎯 اختبار Orange Jordan التقني',
        subtitle: 'اكتشف شخصيتك التقنية!',
        registrationTitle: '📝 معلوماتك الشخصية',
        registrationSubtitle: 'الرجاء إدخال معلوماتك قبل بدء الاختبار',
        labelName: 'الاسم الكامل *',
        labelEmail: 'البريد الإلكتروني *',
        labelPhone: 'رقم الهاتف *',
        placeholderName: 'أدخل اسمك الكامل',
        placeholderEmail: 'example@email.com',
        placeholderPhone: '07XXXXXXXX',
        btnStartQuiz: '🎮 ابدأ الاختبار',
        btnResults: '📊 عرض النتائج',
        errorNameRequired: 'الرجاء إدخال الاسم الكامل',
        errorNameMinLength: 'الاسم يجب أن يكون 3 أحرف على الأقل',
        errorEmailRequired: 'الرجاء إدخال البريد الإلكتروني',
        errorEmailInvalid: 'البريد الإلكتروني غير صحيح',
        errorPhoneRequired: 'الرجاء إدخال رقم الهاتف',
        errorPhoneInvalid: 'رقم الهاتف يجب أن يكون 10 أرقام تبدأ بـ 07'
    },
    en: {
        title: '🎯 Orange Jordan Tech Quiz',
        subtitle: 'Discover Your Tech Profile!',
        registrationTitle: '📝 Your Information',
        registrationSubtitle: 'Please enter your information before starting the quiz',
        labelName: 'Full Name *',
        labelEmail: 'Email Address *',
        labelPhone: 'Phone Number *',
        placeholderName: 'Enter your full name',
        placeholderEmail: 'example@email.com',
        placeholderPhone: '07XXXXXXXX',
        btnStartQuiz: '🎮 Start Quiz',
        btnResults: '📊 Show Results',
        errorNameRequired: 'Please enter your full name',
        errorNameMinLength: 'Name must be at least 3 characters',
        errorEmailRequired: 'Please enter your email address',
        errorEmailInvalid: 'Invalid email address',
        errorPhoneRequired: 'Please enter your phone number',
        errorPhoneInvalid: 'Phone number must be 10 digits starting with 07'
    }
};

// Language selection
function selectLanguage(lang) {
    selectedLanguage = lang;

    // Play click sound
    if (window.soundSystem) {
        soundSystem.playClick();
    }

    // Update button states
    document.getElementById('btn-arabic').classList.toggle('selected', lang === 'ar');
    document.getElementById('btn-english').classList.toggle('selected', lang === 'en');

    // Update text direction
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update text content
    const t = translations[lang];
    document.getElementById('home-title').textContent = t.title;
    document.getElementById('home-subtitle').textContent = t.subtitle;
    document.getElementById('registration-title').textContent = t.registrationTitle;
    document.getElementById('registration-subtitle').textContent = t.registrationSubtitle;
    document.getElementById('label-name').textContent = t.labelName;
    document.getElementById('label-email').textContent = t.labelEmail;
    document.getElementById('label-phone').textContent = t.labelPhone;
    document.getElementById('user-name').placeholder = t.placeholderName;
    document.getElementById('user-email').placeholder = t.placeholderEmail;
    document.getElementById('user-phone').placeholder = t.placeholderPhone;
    document.getElementById('btn-start-quiz').textContent = t.btnStartQuiz;
    document.getElementById('btn-results-text').textContent = t.btnResults;

    // Store language preference
    localStorage.setItem('quizLanguage', lang);
}

// Validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    // Jordan phone number: 10 digits starting with 07
    const phoneRegex = /^07\d{8}$/;
    return phoneRegex.test(phone);
}

// Validate and start quiz
function validateAndStartQuiz() {
    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const phone = document.getElementById('user-phone').value.trim();

    let isValid = true;
    const t = translations[selectedLanguage];

    // Clear previous errors
    document.getElementById('error-name').textContent = '';
    document.getElementById('error-email').textContent = '';
    document.getElementById('error-phone').textContent = '';
    document.getElementById('user-name').classList.remove('error', 'success');
    document.getElementById('user-email').classList.remove('error', 'success');
    document.getElementById('user-phone').classList.remove('error', 'success');

    // Validate name
    if (!name) {
        document.getElementById('error-name').textContent = t.errorNameRequired;
        document.getElementById('user-name').classList.add('error');
        isValid = false;
    } else if (name.length < 3) {
        document.getElementById('error-name').textContent = t.errorNameMinLength;
        document.getElementById('user-name').classList.add('error');
        isValid = false;
    } else {
        document.getElementById('user-name').classList.add('success');
    }

    // Validate email
    if (!email) {
        document.getElementById('error-email').textContent = t.errorEmailRequired;
        document.getElementById('user-email').classList.add('error');
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('error-email').textContent = t.errorEmailInvalid;
        document.getElementById('user-email').classList.add('error');
        isValid = false;
    } else {
        document.getElementById('user-email').classList.add('success');
    }

    // Validate phone
    if (!phone) {
        document.getElementById('error-phone').textContent = t.errorPhoneRequired;
        document.getElementById('user-phone').classList.add('error');
        isValid = false;
    } else if (!validatePhone(phone)) {
        document.getElementById('error-phone').textContent = t.errorPhoneInvalid;
        document.getElementById('user-phone').classList.add('error');
        isValid = false;
    } else {
        document.getElementById('user-phone').classList.add('success');
    }

    if (isValid) {
        // Store user data
        const userData = {
            name: name,
            email: email,
            phone: phone
        };
        localStorage.setItem('quizUserData', JSON.stringify(userData));
        localStorage.setItem('quizLanguage', selectedLanguage);

        // Play success sound
        if (window.soundSystem) {
            soundSystem.playSuccess();
        }

        // Navigate to quiz page
        setTimeout(() => {
            window.location.href = 'quiz.html';
        }, 500);
    }
}

// Show results
function showResults() {
    if (window.soundSystem) {
        soundSystem.playClick();
    }
    window.location.href = 'dashboard.html';
}

// Sound toggle
function toggleSound() {
    const isMuted = soundSystem.toggleMute();
    localStorage.setItem('quizSoundMuted', isMuted);
    updateMuteButton(isMuted);

    if (!isMuted) {
        soundSystem.playClick();
    }
}

function updateMuteButton(isMuted) {
    const btn = document.getElementById('mute-btn');
    btn.textContent = isMuted ? '🔇' : '🔊';
}

// Load saved language preference
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('quizLanguage') || 'ar';
    selectLanguage(savedLang);

    // Load mute preference
    const savedMuteState = localStorage.getItem('quizSoundMuted');
    if (savedMuteState === 'true') {
        soundSystem.setMute(true);
        updateMuteButton(true);
    }
});
