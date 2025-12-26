// Main Application Controller
const App = {
    players: [],
    roundsCount: 3,
    timerInterval: null,
    gameStarted: false,

    // Initialize the application
    async init() {
        console.log('Initializing Million Dollar Secret...');

        // Initialize systems
        Audio.init();
        UI.init();
        this.setupEventListeners();
        this.loadSettings();

        // Check for existing session to reconnect
        const session = Storage.session.get();
        if (session) {
            await this.attemptReconnect(session);
        }

        // Register service worker for PWA
        this.registerServiceWorker();
    },

    // Setup all event listeners
    setupEventListeners() {
        // Language selection
        document.querySelectorAll('.btn-language').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                I18n.setLanguage(lang);
                UI.showScreen('screen-menu');
                Audio.play('click');
            });
        });

        // Menu buttons
        document.getElementById('btn-create-room').addEventListener('click', () => {
            UI.showScreen('screen-create');
            Audio.play('click');
        });

        document.getElementById('btn-join-room').addEventListener('click', () => {
            UI.showScreen('screen-join');
            Audio.play('click');
        });

        document.getElementById('btn-how-to-play').addEventListener('click', () => {
            UI.renderHowToPlay();
            UI.showScreen('screen-howtoplay');
            Audio.play('click');
        });

        document.getElementById('btn-settings').addEventListener('click', () => {
            UI.showScreen('screen-settings');
            Audio.play('click');
        });

        document.getElementById('btn-change-language').addEventListener('click', () => {
            UI.showScreen('screen-language');
            Audio.play('click');
        });

        // Back buttons
        document.querySelectorAll('.btn-back').forEach(btn => {
            btn.addEventListener('click', () => {
                UI.showScreen('screen-menu');
                Audio.play('click');
            });
        });

        // Create room
        document.getElementById('btn-rounds-minus').addEventListener('click', () => {
            if (this.roundsCount > 2) {
                this.roundsCount--;
                document.getElementById('rounds-count').textContent = this.roundsCount;
                Audio.play('click');
            }
        });

        document.getElementById('btn-rounds-plus').addEventListener('click', () => {
            if (this.roundsCount < 5) {
                this.roundsCount++;
                document.getElementById('rounds-count').textContent = this.roundsCount;
                Audio.play('click');
            }
        });

        document.getElementById('btn-start-create').addEventListener('click', () => this.createRoom());

        // Join room
        document.getElementById('btn-start-join').addEventListener('click', () => this.joinRoom());

        // Lobby
        document.getElementById('btn-copy-code').addEventListener('click', () => this.copyRoomCode());
        document.getElementById('btn-start-game').addEventListener('click', () => this.startGame());
        document.getElementById('btn-leave-lobby').addEventListener('click', () => this.leaveRoom());

        // Game
        document.getElementById('btn-accept-mission').addEventListener('click', () => {
            UI.hideModal('modal-mission');
            Audio.play('click');
        });

        document.getElementById('btn-close-trophy').addEventListener('click', () => {
            UI.hideModal('modal-trophy');
            Audio.play('click');
        });

        document.getElementById('btn-close-power').addEventListener('click', () => {
            UI.hideModal('modal-power');
            Audio.play('click');
        });

        // Results
        document.getElementById('btn-play-again').addEventListener('click', () => this.playAgain());
        document.getElementById('btn-back-menu').addEventListener('click', () => this.backToMenu());

        // Settings toggles
        document.getElementById('setting-sound').addEventListener('change', (e) => {
            Audio.setEnabled(e.target.checked);
        });

        document.getElementById('setting-vibration').addEventListener('change', (e) => {
            Audio.setVibrationEnabled(e.target.checked);
        });

        document.getElementById('setting-darkmode').addEventListener('change', (e) => {
            // Dark mode is always on for now
        });

        // Room code input - auto uppercase
        document.getElementById('input-room-code').addEventListener('input', (e) => {
            e.target.value = e.target.value.toUpperCase();
        });

        // Setup network callbacks
        this.setupNetworkCallbacks();
    },

    // Setup network event handlers
    setupNetworkCallbacks() {
        Network.on('playerJoin', (player) => this.handlePlayerJoin(player));
        Network.on('playerLeave', (player) => this.handlePlayerLeave(player));
        Network.on('gameStateUpdate', (state) => this.handleGameStateUpdate(state));
        Network.on('message', (peerId, data) => this.handleMessage(peerId, data));
        Network.on('connectionLost', () => this.handleConnectionLost());
        Network.on('error', (error) => this.handleNetworkError(error));
    },

    // Load settings
    loadSettings() {
        const settings = Storage.settings.get();
        document.getElementById('setting-sound').checked = settings.sound;
        document.getElementById('setting-vibration').checked = settings.vibration;
        document.getElementById('setting-darkmode').checked = settings.darkMode;
    },

    // Create a room
    async createRoom() {
        const name = document.getElementById('input-host-name').value.trim();
        if (name.length < 2) {
            UI.toast(I18n.t('nameTooShort'), 'error');
            return;
        }

        const avatar = UI.getSelectedAvatar('avatar-selector-host');

        UI.showLoading(true, I18n.t('connecting'));

        try {
            // createRoom handles its own initialization with room code as peer ID
            const roomCode = await Network.createRoom({ name, avatar });

            // Add host as first player
            this.players = [{
                id: Network.myPeerId,
                name: name,
                avatar: avatar,
                isHost: true,
                joinedAt: Date.now()
            }];

            // Update room code display
            document.getElementById('display-room-code').textContent = roomCode;

            UI.showLoading(false);
            UI.showScreen('screen-lobby');
            UI.updateLobbyPlayers(this.players);

            Audio.play('success');

            // Save profile
            Storage.profile.set({ name, avatar, stats: Storage.profile.get().stats });

        } catch (error) {
            console.error('Failed to create room:', error);
            UI.showLoading(false);
            UI.toast(I18n.t('connectionLost'), 'error');
        }
    },

    // Join a room
    async joinRoom() {
        const name = document.getElementById('input-guest-name').value.trim();
        const roomCode = document.getElementById('input-room-code').value.trim().toUpperCase();

        if (name.length < 2) {
            UI.toast(I18n.t('nameTooShort'), 'error');
            return;
        }

        if (roomCode.length !== 6) {
            UI.toast(I18n.t('invalidCode'), 'error');
            return;
        }

        const avatar = UI.getSelectedAvatar('avatar-selector-guest');

        UI.showLoading(true, I18n.t('connecting'));

        try {
            await Network.init();
            await Network.joinRoom(roomCode, { name, avatar });

            document.getElementById('display-room-code').textContent = roomCode;

            UI.showLoading(false);
            UI.showScreen('screen-lobby');

            Audio.play('success');

            // Save profile
            Storage.profile.set({ name, avatar, stats: Storage.profile.get().stats });

        } catch (error) {
            console.error('Failed to join room:', error);
            UI.showLoading(false);
            UI.toast(I18n.t('roomNotFound'), 'error');
        }
    },

    // Handle player join (host only)
    handlePlayerJoin(player) {
        // Check if game already started
        if (this.gameStarted) {
            return { accepted: false, reason: 'gameInProgress' };
        }

        // Check max players
        if (this.players.length >= GameLogic.config.maxPlayers) {
            return { accepted: false, reason: 'roomFull' };
        }

        // Check duplicate name
        if (this.players.some(p => p.name.toLowerCase() === player.name.toLowerCase())) {
            player.name = player.name + Math.floor(Math.random() * 100);
        }

        this.players.push(player);
        UI.updateLobbyPlayers(this.players);
        UI.toast(`${player.name} ${I18n.t('playerJoined')}`, 'info');
        Audio.play('playerJoin');

        // Broadcast updated player list to all
        Network.broadcast({
            type: 'PLAYER_LIST',
            players: this.players
        });

        return { accepted: true };
    },

    // Handle player leave
    handlePlayerLeave(player) {
        this.players = this.players.filter(p => p.id !== player.id);
        UI.updateLobbyPlayers(this.players);
        UI.toast(`${player.name} ${I18n.t('playerLeft')}`, 'info');
        Audio.play('playerLeave');

        // Broadcast updated player list
        if (Network.isHost) {
            Network.broadcast({
                type: 'PLAYER_LIST',
                players: this.players
            });
        }
    },

    // Handle incoming messages
    handleMessage(peerId, data) {
        console.log('Message received:', data.type);

        switch (data.type) {
            case 'PLAYER_LIST':
                this.players = data.players;
                UI.updateLobbyPlayers(this.players);
                break;

            case 'GAME_START':
                this.gameStarted = true;
                this.handleGameStart(data);
                break;

            case 'GAME_ACTION':
                if (Network.isHost) {
                    this.handleGameAction(data.action, data.data, data.playerId);
                }
                break;

            case 'PHASE_CHANGE':
                this.handlePhaseChange(data.phase, data.state);
                break;

            case 'TIMER_UPDATE':
                this.updateTimer(data.time);
                break;

            case 'MINIGAME_SCORE':
                this.handleMinigameScore(data.playerId, data.score);
                break;
        }
    },

    // Handle game state updates (guests)
    handleGameStateUpdate(state) {
        GameLogic.importState(state);
        this.renderCurrentPhase();
    },

    // Start the game (host only)
    startGame() {
        if (!Network.isHost) return;
        if (this.players.length < GameLogic.config.minPlayers) {
            UI.toast(I18n.t('needMorePlayers'), 'warning');
            return;
        }

        this.gameStarted = true;
        const state = GameLogic.initGame(this.players, this.roundsCount);

        // Broadcast game start to all players
        Network.broadcast({
            type: 'GAME_START',
            state: state
        });

        // Start the game locally
        this.handleGameStart({ state });
    },

    // Handle game start
    handleGameStart(data) {
        GameLogic.importState(data.state);
        UI.showScreen('screen-game');
        this.renderCurrentPhase();
    },

    // Render the current game phase
    renderCurrentPhase() {
        const state = GameLogic.state;
        const myPlayer = state.players.find(p => p.id === Network.myPeerId);

        UI.updateGameHeader(state.round, state.totalRounds, state.phase, state.timer);
        UI.updatePlayerStatus(myPlayer?.points || 0, myPlayer?.isMillionaire || false);

        switch (state.phase) {
            case 'roleReveal':
                UI.renderRoleReveal(myPlayer, myPlayer?.isMillionaire);
                if (Network.isHost) {
                    setTimeout(() => this.nextPhase(), 5000);
                }
                break;

            case 'mission':
                if (myPlayer?.isMillionaire && state.currentMission) {
                    UI.renderMission(state.currentMission);
                }
                if (Network.isHost) {
                    setTimeout(() => this.nextPhase(), 3000);
                }
                break;

            case 'discussion':
                UI.renderDiscussion(state.timer);
                if (Network.isHost) {
                    this.startTimer(GameLogic.config.roundDuration, () => this.nextPhase());
                }
                break;

            case 'minigame':
                const game = state.currentMinigame || Minigames.selectRandom();
                UI.renderMinigame(game);
                const container = document.getElementById('minigame-container');
                Minigames.start(game, container, (score) => {
                    Network.sendGameAction('MINIGAME_COMPLETE', { score });
                });
                break;

            case 'trophyRoom':
                const isReceiver = state.clueReceiver === Network.myPeerId;
                UI.renderTrophyRoom(state.currentClue, isReceiver);
                if (Network.isHost) {
                    setTimeout(() => this.nextPhase(), 10000);
                }
                break;

            case 'voting':
                UI.renderVoting(state.players, Network.myPeerId);
                this.setupVotingHandlers();
                if (Network.isHost) {
                    this.startTimer(GameLogic.config.votingDuration, () => this.nextPhase());
                }
                break;

            case 'results':
                UI.renderResults(state.phaseData, state.players);
                if (Network.isHost) {
                    setTimeout(() => this.nextPhase(), 8000);
                }
                break;

            case 'gameOver':
                UI.renderGameOver(
                    state.phaseData.winner,
                    GameLogic.getRankings(),
                    state.phaseData.millionaireEscaped
                );
                break;
        }
    },

    // Setup voting handlers
    setupVotingHandlers() {
        const voteBtn = document.getElementById('btn-cast-vote');
        if (voteBtn) {
            voteBtn.addEventListener('click', () => {
                const selected = document.querySelector('.vote-option.selected');
                if (selected) {
                    const votedForId = selected.dataset.playerId;
                    Network.sendGameAction('VOTE', { votedForId });
                    voteBtn.disabled = true;
                    voteBtn.textContent = I18n.t('voteLocked');
                    Audio.play('vote');
                }
            });
        }
    },

    // Handle game actions (host only)
    handleGameAction(action, data, playerId) {
        switch (action) {
            case 'VOTE':
                GameLogic.castVote(playerId, data.votedForId);
                // Check if all votes are in
                const activePlayers = GameLogic.getActivePlayers();
                const voteCount = Object.keys(GameLogic.state.votes).length;
                if (voteCount >= activePlayers.length) {
                    this.nextPhase();
                }
                break;

            case 'MINIGAME_COMPLETE':
                const team = GameLogic.getPlayerTeam(playerId);
                if (team) {
                    GameLogic.state.minigameScores[team] += data.score;
                    Network.broadcast({
                        type: 'MINIGAME_SCORE',
                        playerId: playerId,
                        score: data.score,
                        teamScores: GameLogic.state.minigameScores
                    });
                }
                break;

            case 'USE_POWER':
                const result = GameLogic.usePower(playerId, data.powerType, data.targetId);
                if (result) {
                    Audio.play('power');
                }
                break;

            case 'MISSION_COMPLETE':
                GameLogic.completeMission();
                break;
        }
    },

    // Advance to next phase (host only)
    nextPhase() {
        if (!Network.isHost) return;

        this.stopTimer();
        Minigames.stop();

        const newPhase = GameLogic.nextPhase();

        // Broadcast phase change
        Network.broadcast({
            type: 'PHASE_CHANGE',
            phase: newPhase,
            state: GameLogic.exportState()
        });

        // Render locally
        this.renderCurrentPhase();
    },

    // Handle phase change (guests)
    handlePhaseChange(phase, state) {
        GameLogic.importState(state);
        this.renderCurrentPhase();
    },

    // Handle minigame score
    handleMinigameScore(playerId, score) {
        // Update UI with score info
        const player = GameLogic.state.players.find(p => p.id === playerId);
        if (player) {
            UI.toast(`${player.name}: ${score} pts`, 'info');
        }
    },

    // Start timer
    startTimer(seconds, onComplete) {
        this.stopTimer();
        GameLogic.state.timer = seconds;

        this.timerInterval = setInterval(() => {
            GameLogic.state.timer--;

            // Broadcast timer update
            Network.broadcast({
                type: 'TIMER_UPDATE',
                time: GameLogic.state.timer
            });

            this.updateTimer(GameLogic.state.timer);

            if (GameLogic.state.timer <= 0) {
                this.stopTimer();
                if (onComplete) onComplete();
            }
        }, 1000);
    },

    // Stop timer
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },

    // Update timer display
    updateTimer(time) {
        const timerValue = document.getElementById('timer-value');
        const timerDisplay = document.getElementById('timer-display');

        if (timerValue) {
            timerValue.textContent = time;
        }

        if (timerDisplay) {
            timerDisplay.classList.remove('warning', 'danger');
            if (time <= 10) {
                timerDisplay.classList.add('danger');
                Audio.play('countdown');
            } else if (time <= 30) {
                timerDisplay.classList.add('warning');
            }
        }
    },

    // Copy room code to clipboard
    async copyRoomCode() {
        const code = document.getElementById('display-room-code').textContent;
        try {
            await navigator.clipboard.writeText(code);
            UI.toast(I18n.t('copied'), 'success');
            Audio.play('success');
        } catch (e) {
            // Fallback for older browsers
            const input = document.createElement('input');
            input.value = code;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            UI.toast(I18n.t('copied'), 'success');
        }
    },

    // Leave the room
    leaveRoom() {
        this.stopTimer();
        Network.disconnect();
        this.players = [];
        this.gameStarted = false;
        UI.showScreen('screen-menu');
        Audio.play('click');
    },

    // Play again
    playAgain() {
        if (!Network.isHost) return;

        this.gameStarted = false;

        // Reset players' points and status
        this.players = this.players.map(p => ({
            ...p,
            points: 0,
            isMillionaire: false,
            isEliminated: false,
            powers: null
        }));

        // Broadcast reset
        Network.broadcast({
            type: 'PLAYER_LIST',
            players: this.players
        });

        UI.showScreen('screen-lobby');
        UI.updateLobbyPlayers(this.players);
    },

    // Back to menu
    backToMenu() {
        this.leaveRoom();
    },

    // Handle connection lost
    handleConnectionLost() {
        this.stopTimer();
        Minigames.stop();
        UI.showLoading(true, I18n.t('reconnecting'));
    },

    // Handle network errors
    handleNetworkError(error) {
        UI.showLoading(false);
        UI.toast(I18n.t(error) || error, 'error');
    },

    // Attempt to reconnect to existing session
    async attemptReconnect(session) {
        try {
            UI.showLoading(true, I18n.t('reconnecting'));
            await Network.init();

            if (session.isHost) {
                // Restore as host
                Network.isHost = true;
                Network.roomCode = session.roomCode;
                Network.myPlayerData = session.playerData;

                const savedState = Storage.gameState.get();
                if (savedState) {
                    GameLogic.importState(savedState);
                    this.players = GameLogic.state.players;
                    this.gameStarted = GameLogic.state.phase !== 'lobby';

                    if (this.gameStarted) {
                        UI.showScreen('screen-game');
                        this.renderCurrentPhase();
                    } else {
                        UI.showScreen('screen-lobby');
                        document.getElementById('display-room-code').textContent = session.roomCode;
                        UI.updateLobbyPlayers(this.players);
                    }
                }
            } else {
                // Reconnect as guest
                await Network.joinRoom(session.roomCode, session.playerData);
                UI.showScreen('screen-lobby');
                document.getElementById('display-room-code').textContent = session.roomCode;
            }

            UI.showLoading(false);
        } catch (e) {
            console.error('Reconnect failed:', e);
            UI.showLoading(false);
            Storage.session.clear();
        }
    },

    // Register service worker
    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(reg => console.log('Service Worker registered'))
                .catch(err => console.log('Service Worker registration failed:', err));
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());

// Handle visibility change (save state when app goes to background)
document.addEventListener('visibilitychange', () => {
    if (document.hidden && Network.isHost && App.gameStarted) {
        Storage.gameState.save(GameLogic.exportState());
    }
});

// Handle before unload
window.addEventListener('beforeunload', () => {
    if (Network.isHost && App.gameStarted) {
        Storage.gameState.save(GameLogic.exportState());
    }
});
