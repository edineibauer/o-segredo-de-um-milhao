// Audio System - Sound effects using Web Audio API
const Audio = {
    context: null,
    enabled: true,
    vibrationEnabled: true,

    init() {
        const settings = Storage.settings.get();
        this.enabled = settings.sound;
        this.vibrationEnabled = settings.vibration;

        // Create AudioContext on first user interaction
        const initContext = () => {
            if (!this.context) {
                this.context = new (window.AudioContext || window.webkitAudioContext)();
            }
            document.removeEventListener('click', initContext);
            document.removeEventListener('touchstart', initContext);
        };

        document.addEventListener('click', initContext);
        document.addEventListener('touchstart', initContext);
    },

    setEnabled(enabled) {
        this.enabled = enabled;
        Storage.settings.update('sound', enabled);
    },

    setVibrationEnabled(enabled) {
        this.vibrationEnabled = enabled;
        Storage.settings.update('vibration', enabled);
    },

    // Create oscillator-based sounds
    playTone(frequency, duration, type = 'sine', volume = 0.3) {
        if (!this.enabled || !this.context) return;

        try {
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);

            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency, this.context.currentTime);

            gainNode.gain.setValueAtTime(volume, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + duration);

            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + duration);
        } catch (e) {
            console.warn('Audio playTone error:', e);
        }
    },

    // Play a sequence of notes
    playSequence(notes, interval = 0.15) {
        notes.forEach((note, i) => {
            setTimeout(() => {
                this.playTone(note.freq, note.duration || 0.2, note.type || 'sine', note.volume || 0.3);
            }, i * interval * 1000);
        });
    },

    // Predefined sound effects
    sounds: {
        click() {
            Audio.playTone(800, 0.1, 'square', 0.15);
        },

        success() {
            Audio.playSequence([
                { freq: 523, duration: 0.1 },
                { freq: 659, duration: 0.1 },
                { freq: 784, duration: 0.2 }
            ], 0.1);
        },

        error() {
            Audio.playSequence([
                { freq: 300, duration: 0.15, type: 'sawtooth' },
                { freq: 250, duration: 0.2, type: 'sawtooth' }
            ], 0.15);
        },

        notification() {
            Audio.playSequence([
                { freq: 880, duration: 0.1 },
                { freq: 1100, duration: 0.15 }
            ], 0.12);
        },

        reveal() {
            Audio.playSequence([
                { freq: 400, duration: 0.15 },
                { freq: 500, duration: 0.15 },
                { freq: 600, duration: 0.15 },
                { freq: 800, duration: 0.3 }
            ], 0.12);
        },

        countdown() {
            Audio.playTone(600, 0.15, 'sine', 0.25);
        },

        countdownFinal() {
            Audio.playTone(800, 0.3, 'sine', 0.35);
        },

        vote() {
            Audio.playTone(440, 0.2, 'triangle', 0.2);
        },

        eliminate() {
            Audio.playSequence([
                { freq: 400, duration: 0.2, type: 'sawtooth' },
                { freq: 300, duration: 0.2, type: 'sawtooth' },
                { freq: 200, duration: 0.4, type: 'sawtooth' }
            ], 0.2);
        },

        points() {
            Audio.playSequence([
                { freq: 523, duration: 0.08 },
                { freq: 659, duration: 0.08 },
                { freq: 784, duration: 0.08 },
                { freq: 1047, duration: 0.15 }
            ], 0.08);
        },

        pointsLost() {
            Audio.playSequence([
                { freq: 400, duration: 0.1 },
                { freq: 350, duration: 0.15 }
            ], 0.1);
        },

        power() {
            Audio.playSequence([
                { freq: 300, duration: 0.1, type: 'square' },
                { freq: 400, duration: 0.1, type: 'square' },
                { freq: 600, duration: 0.15, type: 'square' },
                { freq: 800, duration: 0.2, type: 'square' }
            ], 0.1);
        },

        mission() {
            Audio.playSequence([
                { freq: 440, duration: 0.2 },
                { freq: 550, duration: 0.15 },
                { freq: 440, duration: 0.2 },
                { freq: 660, duration: 0.3 }
            ], 0.18);
        },

        winner() {
            Audio.playSequence([
                { freq: 523, duration: 0.15 },
                { freq: 523, duration: 0.15 },
                { freq: 523, duration: 0.15 },
                { freq: 698, duration: 0.4 },
                { freq: 659, duration: 0.15 },
                { freq: 698, duration: 0.15 },
                { freq: 784, duration: 0.5 }
            ], 0.15);
        },

        tick() {
            Audio.playTone(1000, 0.05, 'sine', 0.1);
        },

        playerJoin() {
            Audio.playSequence([
                { freq: 600, duration: 0.1 },
                { freq: 800, duration: 0.15 }
            ], 0.1);
        },

        playerLeave() {
            Audio.playSequence([
                { freq: 500, duration: 0.1 },
                { freq: 350, duration: 0.15 }
            ], 0.1);
        },

        minigameStart() {
            Audio.playSequence([
                { freq: 440, duration: 0.1 },
                { freq: 550, duration: 0.1 },
                { freq: 660, duration: 0.1 },
                { freq: 880, duration: 0.2 }
            ], 0.12);
        },

        minigameTap() {
            Audio.playTone(600 + Math.random() * 200, 0.05, 'square', 0.15);
        },

        minigameWin() {
            Audio.playSequence([
                { freq: 523, duration: 0.1 },
                { freq: 659, duration: 0.1 },
                { freq: 784, duration: 0.15 },
                { freq: 1047, duration: 0.3 }
            ], 0.1);
        }
    },

    // Play a sound effect
    play(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName]();
        }
    },

    // Vibration
    vibrate(pattern = 50) {
        if (this.vibrationEnabled && 'vibrate' in navigator) {
            try {
                navigator.vibrate(pattern);
            } catch (e) {
                // Vibration not supported or blocked
            }
        }
    },

    // Combined feedback
    feedback(soundName, vibratePattern = 50) {
        this.play(soundName);
        this.vibrate(vibratePattern);
    }
};
