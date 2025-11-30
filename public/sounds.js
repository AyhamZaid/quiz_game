// Sound System for Quiz Game
class SoundSystem {
    constructor() {
        this.audioContext = null;
        this.isMuted = false;
        this.backgroundMusic = null;
        this.backgroundGainNode = null;
        this.isMusicPlaying = false;
        this.initAudioContext();
    }

    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    }

    // Resume audio context (required for some browsers)
    resumeContext() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    // Play a tone with specific frequency and duration
    playTone(frequency, duration, type = 'sine', volume = 0.3) {
        if (this.isMuted || !this.audioContext) return;

        this.resumeContext();

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        // Envelope for smooth sound
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    // Play multiple tones in sequence
    playMelody(notes, noteDuration = 0.15) {
        if (this.isMuted || !this.audioContext) return;

        notes.forEach((frequency, index) => {
            setTimeout(() => {
                this.playTone(frequency, noteDuration);
            }, index * noteDuration * 1000);
        });
    }

    // Play background music (looping upbeat melody)
    playBackgroundMusic() {
        if (this.isMuted || !this.audioContext || this.isMusicPlaying) return;

        this.resumeContext();
        this.isMusicPlaying = true;

        // Create gain node for background music volume control
        this.backgroundGainNode = this.audioContext.createGain();
        this.backgroundGainNode.gain.value = 0.15; // Lower volume for background
        this.backgroundGainNode.connect(this.audioContext.destination);

        // Upbeat melody pattern (C major scale with rhythm)
        const melody = [
            { freq: 523, duration: 0.2 },  // C
            { freq: 659, duration: 0.2 },  // E
            { freq: 784, duration: 0.2 },  // G
            { freq: 1047, duration: 0.3 }, // C (high)
            { freq: 784, duration: 0.2 },  // G
            { freq: 659, duration: 0.2 },  // E
            { freq: 523, duration: 0.3 },  // C
            { freq: 587, duration: 0.2 },  // D
            { freq: 659, duration: 0.2 },  // E
            { freq: 784, duration: 0.4 }   // G
        ];

        let currentTime = this.audioContext.currentTime;
        const playMelodyLoop = () => {
            if (!this.isMusicPlaying || this.isMuted) return;

            melody.forEach((note, index) => {
                const oscillator = this.audioContext.createOscillator();
                const noteGain = this.audioContext.createGain();

                oscillator.connect(noteGain);
                noteGain.connect(this.backgroundGainNode);

                oscillator.frequency.value = note.freq;
                oscillator.type = 'sine';

                // Smooth envelope
                noteGain.gain.setValueAtTime(0, currentTime);
                noteGain.gain.linearRampToValueAtTime(0.3, currentTime + 0.01);
                noteGain.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);

                oscillator.start(currentTime);
                oscillator.stop(currentTime + note.duration);

                currentTime += note.duration;
            });

            // Schedule next loop
            const totalDuration = melody.reduce((sum, note) => sum + note.duration, 0);
            setTimeout(() => {
                currentTime = this.audioContext.currentTime;
                playMelodyLoop();
            }, totalDuration * 1000);
        };

        playMelodyLoop();
    }

    // Stop background music
    stopBackgroundMusic() {
        this.isMusicPlaying = false;
        if (this.backgroundGainNode) {
            this.backgroundGainNode.disconnect();
            this.backgroundGainNode = null;
        }
    }

    // Button click sound
    playClick() {
        this.playTone(800, 0.1, 'sine');
    }

    // Hover sound
    playHover() {
        this.playTone(600, 0.05, 'sine', 0.2);
    }

    // Answer selection sound
    playSelect() {
        this.playMelody([523, 659], 0.1); // C, E
    }

    // Success/correct sound
    playSuccess() {
        this.playMelody([523, 659, 784, 1047], 0.15); // C, E, G, C (major chord)
    }

    // Celebration sound (for quiz completion)
    playCelebration() {
        const melody = [
            523, 659, 784, 1047, // C, E, G, C
            1047, 784, 659, 523, // C, G, E, C (reverse)
            1047, 1175, 1319, 1568 // C, D, E, G (ascending)
        ];
        this.playMelody(melody, 0.12);
    }

    // Question transition sound
    playTransition() {
        this.playMelody([659, 784], 0.1); // E, G
    }

    // Toggle mute
    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.stopBackgroundMusic();
        }
        return this.isMuted;
    }

    // Set mute state
    setMute(muted) {
        this.isMuted = muted;
        if (muted) {
            this.stopBackgroundMusic();
        }
    }
}

// Create global sound system instance
const soundSystem = new SoundSystem();

// Load mute preference from localStorage
document.addEventListener('DOMContentLoaded', () => {
    const savedMuteState = localStorage.getItem('quizSoundMuted');
    if (savedMuteState === 'true') {
        soundSystem.setMute(true);
        updateMuteButton(true);
    }
});

// Update mute button appearance
function updateMuteButton(isMuted) {
    const muteBtn = document.getElementById('mute-btn');
    if (muteBtn) {
        muteBtn.textContent = isMuted ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-label', isMuted ? 'Unmute sounds' : 'Mute sounds');
    }
}

// Toggle sound on/off
function toggleSound() {
    const isMuted = soundSystem.toggleMute();
    localStorage.setItem('quizSoundMuted', isMuted);
    updateMuteButton(isMuted);

    // Play a test sound if unmuting
    if (!isMuted) {
        soundSystem.playClick();
    }
}
