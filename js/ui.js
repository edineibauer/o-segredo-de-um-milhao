// UI System - User Interface management
const UI = {
    currentScreen: 'screen-language',
    avatars: ['😀', '😎', '🤠', '🥳', '😈', '👻', '🤖', '👽', '🦊', '🐱', '🦁', '🐸'],

    // Initialize UI
    init() {
        this.setupAvatarSelectors();
        this.updateUI();
    },

    // Show a screen
    showScreen(screenId) {
        // Hide current screen
        const current = document.querySelector('.screen.active');
        if (current) {
            current.classList.remove('active');
        }

        // Show new screen
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
        }

        // Update host-only elements
        this.updateHostElements();
    },

    // Update all i18n text
    updateUI() {
        I18n.updateUI();
    },

    // Setup avatar selectors
    setupAvatarSelectors() {
        const selectors = document.querySelectorAll('.avatar-selector');
        selectors.forEach(selector => {
            selector.innerHTML = this.avatars.map((avatar, index) => `
                <button class="avatar-option${index === 0 ? ' selected' : ''}" data-avatar="${avatar}">
                    ${avatar}
                </button>
            `).join('');

            selector.querySelectorAll('.avatar-option').forEach(option => {
                option.addEventListener('click', (e) => {
                    selector.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('selected'));
                    option.classList.add('selected');
                    Audio.play('click');
                });
            });
        });
    },

    // Get selected avatar
    getSelectedAvatar(selectorId) {
        const selector = document.getElementById(selectorId);
        const selected = selector?.querySelector('.avatar-option.selected');
        return selected?.dataset.avatar || this.avatars[0];
    },

    // Update host-only elements visibility
    updateHostElements() {
        if (Network.isHost) {
            document.body.classList.add('is-host');
        } else {
            document.body.classList.remove('is-host');
        }
    },

    // Show toast notification
    toast(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        container.appendChild(toast);

        Audio.play('notification');

        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },

    // Show/hide loading overlay
    showLoading(show = true, text = null) {
        const overlay = document.getElementById('loading-overlay');
        const loadingText = document.getElementById('loading-text');

        if (show) {
            overlay.classList.remove('hidden');
            if (text) {
                loadingText.textContent = text;
            } else {
                loadingText.textContent = I18n.t('connecting');
            }
        } else {
            overlay.classList.add('hidden');
        }
    },

    // Update lobby players list
    updateLobbyPlayers(players) {
        const container = document.getElementById('lobby-players');
        const myId = Network.myPeerId;

        container.innerHTML = players.map((player, index) => `
            <div class="player-item ${player.isHost ? 'host' : ''} ${player.id === myId ? 'me' : ''}" data-id="${player.id}">
                <div class="player-avatar">${player.avatar}</div>
                <div class="player-info">
                    <div class="player-name">${player.name}${player.id === myId ? ' (You)' : ''}</div>
                    ${player.isHost ? `<div class="player-badge">👑 ${I18n.t('host')}</div>` : ''}
                </div>
                <div class="player-status">✓</div>
            </div>
        `).join('');

        // Update start button state
        const startBtn = document.getElementById('btn-start-game');
        if (startBtn && Network.isHost) {
            startBtn.disabled = players.length < GameLogic.config.minPlayers;
            if (players.length < GameLogic.config.minPlayers) {
                startBtn.title = I18n.t('needMorePlayers');
            }
        }
    },

    // Render role reveal screen
    renderRoleReveal(player, isMillionaire) {
        const content = document.getElementById('game-content');

        if (isMillionaire) {
            content.innerHTML = `
                <div class="role-reveal animate-fadeIn">
                    <div class="role-card millionaire">
                        <div class="role-icon">💰</div>
                        <div class="role-title">${I18n.t('millionaire')}</div>
                        <p class="role-description">${I18n.t('millionaireDesc')}</p>
                    </div>
                    <div class="powers-preview">
                        <h4>${I18n.t('usePower')}</h4>
                        <div class="power-list">
                            <div class="chip"><span class="chip-icon">🛡️</span>${I18n.t('powerShield')}</div>
                            <div class="chip"><span class="chip-icon">↪️</span>${I18n.t('powerRedirect')}</div>
                            <div class="chip"><span class="chip-icon">👻</span>${I18n.t('powerCloak')}</div>
                            <div class="chip"><span class="chip-icon">👁️</span>${I18n.t('powerInsight')}</div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            content.innerHTML = `
                <div class="role-reveal animate-fadeIn">
                    <div class="role-card hunter">
                        <div class="role-icon">🔍</div>
                        <div class="role-title">${I18n.t('hunter')}</div>
                        <p class="role-description">${I18n.t('hunterDesc')}</p>
                    </div>
                </div>
            `;
        }

        Audio.play('reveal');
    },

    // Render mission screen (millionaire only)
    renderMission(mission) {
        const modal = document.getElementById('modal-mission');
        const content = document.getElementById('mission-content');

        content.innerHTML = `
            <div class="mission-card">
                <div class="mission-header">
                    <span class="icon">🎯</span>
                    <h4>${I18n.t('secretMission')}</h4>
                </div>
                <p class="mission-text">${mission.text}</p>
                <div class="mission-reward">
                    <span>🏆</span>
                    <span>+${GameLogic.points.missionComplete} ${I18n.t('bonusPoints')}</span>
                </div>
            </div>
        `;

        this.showModal('modal-mission');
        Audio.play('mission');
    },

    // Render discussion phase
    renderDiscussion(timer) {
        const content = document.getElementById('game-content');

        content.innerHTML = `
            <div class="discussion-section">
                <div class="phase-steps">
                    <div class="phase-step completed"></div>
                    <div class="phase-step completed"></div>
                    <div class="phase-step active"></div>
                    <div class="phase-step"></div>
                    <div class="phase-step"></div>
                    <div class="phase-step"></div>
                </div>
                <div class="discussion-prompt">
                    <h3>💬 ${I18n.t('phaseDiscussion')}</h3>
                    <p>${I18n.t('howToPlayVotingText')}</p>
                </div>
                <div class="scoreboard" id="current-scoreboard">
                    <div class="scoreboard-header">📊 ${I18n.t('points')}</div>
                </div>
            </div>
        `;

        this.updateScoreboard();
    },

    // Render minigame
    renderMinigame(game) {
        const content = document.getElementById('game-content');

        content.innerHTML = `
            <div class="minigame-section">
                <h3 class="minigame-title">🎮 ${Minigames.getName(game)}</h3>
                <p class="minigame-instructions">${Minigames.getDescription(game)}</p>
                <div id="minigame-container"></div>
            </div>
        `;

        Audio.play('minigameStart');
    },

    // Render trophy room
    renderTrophyRoom(clue, isReceiver) {
        const content = document.getElementById('game-content');

        if (isReceiver && clue) {
            content.innerHTML = `
                <div class="trophy-room animate-fadeIn">
                    <h3>🏆 ${I18n.t('trophyRoom')}</h3>
                    <p class="mb-2">${I18n.t('clueReceived')}</p>
                    <div class="clue-card">
                        <div class="clue-icon">🔍</div>
                        <p class="clue-text">${clue.text}</p>
                        <span class="clue-type">${I18n.t('clue' + clue.type.charAt(0).toUpperCase() + clue.type.slice(1))}</span>
                    </div>
                </div>
            `;
            Audio.play('reveal');
        } else {
            content.innerHTML = `
                <div class="waiting-screen">
                    <div class="waiting-icon">🏆</div>
                    <p class="waiting-text">${I18n.t('trophyRoom')}</p>
                    <p class="text-muted">${I18n.t('waitingForVotes')}</p>
                </div>
            `;
        }
    },

    // Render voting screen
    renderVoting(players, myId) {
        const content = document.getElementById('game-content');
        const activePlayers = players.filter(p => !p.isEliminated && p.id !== myId);

        content.innerHTML = `
            <div class="voting-section">
                <h3 class="voting-title">🗳️ ${I18n.t('voteTitle')}</h3>
                <div class="voting-grid">
                    ${activePlayers.map(player => `
                        <div class="vote-option" data-player-id="${player.id}">
                            <div class="avatar">${player.avatar}</div>
                            <div class="name">${player.name}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="action-buttons mt-2">
                    <button id="btn-cast-vote" class="btn btn-primary btn-large" disabled>
                        ${I18n.t('castVote')}
                    </button>
                </div>
            </div>
        `;

        // Setup voting handlers
        const options = content.querySelectorAll('.vote-option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                options.forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');
                document.getElementById('btn-cast-vote').disabled = false;
                Audio.play('click');
            });
        });
    },

    // Render vote results
    renderResults(results, players) {
        const content = document.getElementById('game-content');
        const { voteCounts, eliminatedId, wasMillionaire } = results;

        // Sort players by votes received
        const sortedPlayers = players
            .filter(p => !p.isEliminated || p.id === eliminatedId)
            .map(p => ({
                ...p,
                votes: voteCounts[p.id] || 0
            }))
            .sort((a, b) => b.votes - a.votes);

        content.innerHTML = `
            <div class="results-section animate-fadeIn">
                <h3>📊 ${I18n.t('phaseResults')}</h3>
                <div class="vote-results">
                    ${sortedPlayers.map(player => `
                        <div class="vote-result-item ${player.id === eliminatedId ? 'eliminated' : ''} ${player.id === eliminatedId && wasMillionaire ? 'millionaire-revealed' : ''}">
                            <div class="avatar">${player.avatar}</div>
                            <div class="info">
                                <div class="name">${player.name}</div>
                                <div class="votes">${player.votes} ${I18n.t('votes')}</div>
                            </div>
                            <div class="status">
                                ${player.id === eliminatedId ?
                                    (wasMillionaire ? '💰' : '❌') :
                                    '✓'}
                            </div>
                        </div>
                    `).join('')}
                </div>
                ${wasMillionaire ? `
                    <div class="result-announcement success animate-bounce">
                        <h4>🎉 ${I18n.t('huntersWon')}</h4>
                    </div>
                ` : eliminatedId ? `
                    <div class="result-announcement">
                        <p>${players.find(p => p.id === eliminatedId)?.name} ${I18n.t('eliminated')}</p>
                    </div>
                ` : ''}
            </div>
        `;

        Audio.play(wasMillionaire ? 'winner' : 'eliminate');
    },

    // Render game over screen
    renderGameOver(winner, rankings, millionaireEscaped) {
        this.showScreen('screen-results');

        const winnerDisplay = document.getElementById('winner-display');
        const rankingsContainer = document.getElementById('final-rankings');

        winnerDisplay.innerHTML = `
            <div class="winner-avatar">${winner.avatar}</div>
            <div class="winner-name">${winner.name}</div>
            <div class="winner-score">${winner.points} ${I18n.t('points')}</div>
        `;

        rankingsContainer.innerHTML = `
            <div class="scoreboard">
                <div class="scoreboard-header">${I18n.t('finalScores')}</div>
                ${rankings.map((player, index) => `
                    <div class="scoreboard-row ${player.id === Network.myPeerId ? 'me' : ''} ${player.isEliminated ? 'eliminated' : ''}">
                        <div class="scoreboard-rank ${index < 3 ? 'top-' + (index + 1) : ''}">${index + 1}</div>
                        <div class="scoreboard-player">
                            <span class="scoreboard-avatar">${player.avatar}</span>
                            <span class="scoreboard-name">${player.name} ${player.isMillionaire ? '💰' : ''}</span>
                        </div>
                        <div class="scoreboard-score">${player.points}</div>
                    </div>
                `).join('')}
            </div>
        `;

        Audio.play('winner');
        this.showConfetti();
    },

    // Update scoreboard
    updateScoreboard() {
        const container = document.getElementById('current-scoreboard');
        if (!container) return;

        const rankings = GameLogic.getRankings();

        container.innerHTML = `
            <div class="scoreboard-header">📊 ${I18n.t('points')}</div>
            ${rankings.filter(p => !p.isEliminated).map((player, index) => `
                <div class="scoreboard-row ${player.id === Network.myPeerId ? 'me' : ''}">
                    <div class="scoreboard-rank ${index < 3 ? 'top-' + (index + 1) : ''}">${index + 1}</div>
                    <div class="scoreboard-player">
                        <span class="scoreboard-avatar">${player.avatar}</span>
                        <span class="scoreboard-name">${player.name}</span>
                    </div>
                    <div class="scoreboard-score">${player.points}</div>
                </div>
            `).join('')}
        `;
    },

    // Update game header
    updateGameHeader(round, totalRounds, phase, timer) {
        document.getElementById('current-round').textContent = round;
        document.getElementById('total-rounds').textContent = totalRounds;
        document.getElementById('phase-info').textContent = I18n.t('phase' + phase.charAt(0).toUpperCase() + phase.slice(1));

        const timerDisplay = document.getElementById('timer-display');
        const timerValue = document.getElementById('timer-value');

        if (timer !== undefined) {
            timerValue.textContent = timer;
            timerDisplay.style.display = '';

            timerDisplay.classList.remove('warning', 'danger');
            if (timer <= 10) timerDisplay.classList.add('danger');
            else if (timer <= 30) timerDisplay.classList.add('warning');
        } else {
            timerDisplay.style.display = 'none';
        }
    },

    // Update player status footer
    updatePlayerStatus(points, isMillionaire) {
        document.getElementById('my-points-value').textContent = points;

        const roleIndicator = document.getElementById('my-role-indicator');
        if (isMillionaire) {
            roleIndicator.innerHTML = `<span class="badge badge-gold">💰 ${I18n.t('millionaire')}</span>`;
        } else {
            roleIndicator.innerHTML = `<span class="badge badge-blue">🔍 ${I18n.t('hunter')}</span>`;
        }
    },

    // Show points animation
    showPointsAnimation(points, isPositive) {
        const pointsEl = document.createElement('div');
        pointsEl.className = `points-change ${isPositive ? 'positive' : 'negative'}`;
        pointsEl.textContent = (isPositive ? '+' : '') + points;
        pointsEl.style.left = '50%';
        pointsEl.style.top = '50%';
        document.body.appendChild(pointsEl);

        Audio.play(isPositive ? 'points' : 'pointsLost');

        setTimeout(() => pointsEl.remove(), 1500);
    },

    // Show modal
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    },

    // Hide modal
    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    },

    // Render how to play content
    renderHowToPlay() {
        const content = document.getElementById('howtoplay-content');
        content.innerHTML = `
            <div class="howtoplay-section">
                <p>${I18n.t('howToPlayIntro')}</p>
            </div>
            <div class="howtoplay-section">
                <h3>🎭 ${I18n.t('howToPlayRoles')}</h3>
                <p>${I18n.t('howToPlayRolesText')}</p>
            </div>
            <div class="howtoplay-section">
                <h3>🔄 ${I18n.t('howToPlayRounds')}</h3>
                <p>${I18n.t('howToPlayRoundsText')}</p>
            </div>
            <div class="howtoplay-section">
                <h3>🎯 ${I18n.t('howToPlayMissions')}</h3>
                <p>${I18n.t('howToPlayMissionsText')}</p>
            </div>
            <div class="howtoplay-section">
                <h3>🗳️ ${I18n.t('howToPlayVoting')}</h3>
                <p>${I18n.t('howToPlayVotingText')}</p>
            </div>
            <div class="howtoplay-section">
                <h3>⚡ ${I18n.t('howToPlayPowers')}</h3>
                <p>${I18n.t('howToPlayPowersText')}</p>
            </div>
            <div class="howtoplay-section">
                <h3>🏆 ${I18n.t('howToPlayWinning')}</h3>
                <p>${I18n.t('howToPlayWinningText')}</p>
            </div>
        `;
    },

    // Render powers modal
    renderPowers(powers) {
        const content = document.getElementById('power-content');

        const powersList = [
            { id: 'shield', icon: '🛡️', name: I18n.t('powerShield'), desc: I18n.t('powerShieldDesc') },
            { id: 'redirect', icon: '↪️', name: I18n.t('powerRedirect'), desc: I18n.t('powerRedirectDesc') },
            { id: 'cloak', icon: '👻', name: I18n.t('powerCloak'), desc: I18n.t('powerCloakDesc') },
            { id: 'insight', icon: '👁️', name: I18n.t('powerInsight'), desc: I18n.t('powerInsightDesc') }
        ];

        content.innerHTML = powersList.map(power => {
            const used = powers[power.id]?.used;
            return `
                <div class="power-card ${used ? 'used' : ''}" data-power="${power.id}">
                    <div class="power-header">
                        <span class="power-icon">${power.icon}</span>
                        <span class="power-name">${power.name}</span>
                    </div>
                    <p class="power-description">${power.desc}</p>
                    <div class="power-uses">
                        ${used ? '✗ Used' : `✓ ${powers[power.id]?.uses || 0} ${I18n.t('powersRemaining')}`}
                    </div>
                </div>
            `;
        }).join('');
    },

    // Show confetti celebration
    showConfetti() {
        const container = document.createElement('div');
        container.className = 'confetti-container';
        document.body.appendChild(container);

        const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ff9ff3'];

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            container.appendChild(confetti);
        }

        setTimeout(() => container.remove(), 5000);
    }
};
