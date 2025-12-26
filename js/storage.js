// Storage System - LocalStorage management for game state persistence
const Storage = {
    PREFIX: 'mds_',

    // Save data to localStorage
    save(key, data) {
        try {
            const serialized = JSON.stringify(data);
            localStorage.setItem(this.PREFIX + key, serialized);
            return true;
        } catch (e) {
            console.error('Storage save error:', e);
            return false;
        }
    },

    // Load data from localStorage
    load(key, defaultValue = null) {
        try {
            const serialized = localStorage.getItem(this.PREFIX + key);
            if (serialized === null) return defaultValue;
            return JSON.parse(serialized);
        } catch (e) {
            console.error('Storage load error:', e);
            return defaultValue;
        }
    },

    // Remove data from localStorage
    remove(key) {
        try {
            localStorage.removeItem(this.PREFIX + key);
            return true;
        } catch (e) {
            console.error('Storage remove error:', e);
            return false;
        }
    },

    // Clear all game data
    clear() {
        try {
            Object.keys(localStorage)
                .filter(key => key.startsWith(this.PREFIX))
                .forEach(key => localStorage.removeItem(key));
            return true;
        } catch (e) {
            console.error('Storage clear error:', e);
            return false;
        }
    },

    // Settings management
    settings: {
        get() {
            return Storage.load('settings', {
                sound: true,
                vibration: true,
                darkMode: true
            });
        },

        set(settings) {
            return Storage.save('settings', settings);
        },

        update(key, value) {
            const settings = this.get();
            settings[key] = value;
            return this.set(settings);
        }
    },

    // Player profile management
    profile: {
        get() {
            return Storage.load('profile', {
                name: '',
                avatar: '😀',
                stats: {
                    gamesPlayed: 0,
                    gamesWon: 0,
                    timesMillionaire: 0,
                    timesHunter: 0,
                    totalPoints: 0
                }
            });
        },

        set(profile) {
            return Storage.save('profile', profile);
        },

        updateStats(stats) {
            const profile = this.get();
            Object.keys(stats).forEach(key => {
                if (typeof stats[key] === 'number') {
                    profile.stats[key] = (profile.stats[key] || 0) + stats[key];
                }
            });
            return this.set(profile);
        }
    },

    // Session management (for reconnection)
    session: {
        save(sessionData) {
            return Storage.save('session', {
                ...sessionData,
                timestamp: Date.now()
            });
        },

        get() {
            const session = Storage.load('session', null);
            if (!session) return null;

            // Session expires after 1 hour
            const ONE_HOUR = 60 * 60 * 1000;
            if (Date.now() - session.timestamp > ONE_HOUR) {
                this.clear();
                return null;
            }

            return session;
        },

        clear() {
            return Storage.remove('session');
        }
    },

    // Game state management (for host)
    gameState: {
        save(state) {
            return Storage.save('gameState', {
                ...state,
                timestamp: Date.now()
            });
        },

        get() {
            return Storage.load('gameState', null);
        },

        clear() {
            return Storage.remove('gameState');
        }
    }
};
