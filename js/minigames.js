// Mini-games System
const Minigames = {
    // Available mini-games
    games: [
        {
            id: 'tapSpeed',
            name: { en: 'Speed Tap', pt: 'Toque Rápido', es: 'Toque Veloz' },
            description: { en: 'Tap as fast as you can!', pt: 'Toque o mais rápido possível!', es: '¡Toca lo más rápido posible!' },
            duration: 10,
            type: 'individual'
        },
        {
            id: 'memory',
            name: { en: 'Memory Match', pt: 'Jogo da Memória', es: 'Juego de Memoria' },
            description: { en: 'Find all matching pairs!', pt: 'Encontre todos os pares!', es: '¡Encuentra todos los pares!' },
            duration: 30,
            type: 'individual'
        },
        {
            id: 'reaction',
            name: { en: 'Reaction Time', pt: 'Tempo de Reação', es: 'Tiempo de Reacción' },
            description: { en: 'Tap when it turns green!', pt: 'Toque quando ficar verde!', es: '¡Toca cuando se ponga verde!' },
            duration: 20,
            type: 'individual'
        },
        {
            id: 'sequence',
            name: { en: 'Sequence', pt: 'Sequência', es: 'Secuencia' },
            description: { en: 'Remember and repeat the sequence!', pt: 'Memorize e repita a sequência!', es: '¡Memoriza y repite la secuencia!' },
            duration: 30,
            type: 'individual'
        },
        {
            id: 'mathQuiz',
            name: { en: 'Quick Math', pt: 'Matemática Rápida', es: 'Matemática Rápida' },
            description: { en: 'Solve equations quickly!', pt: 'Resolva equações rapidamente!', es: '¡Resuelve ecuaciones rápidamente!' },
            duration: 20,
            type: 'individual'
        }
    ],

    currentGame: null,
    score: 0,
    gameData: {},
    onComplete: null,
    timerInterval: null,
    timeRemaining: 0,

    // Select a random mini-game
    selectRandom() {
        const randomIndex = Math.floor(Math.random() * this.games.length);
        this.currentGame = this.games[randomIndex];
        return this.currentGame;
    },

    // Get localized name
    getName(game = this.currentGame) {
        const lang = I18n.currentLang;
        return game.name[lang] || game.name.en;
    },

    // Get localized description
    getDescription(game = this.currentGame) {
        const lang = I18n.currentLang;
        return game.description[lang] || game.description.en;
    },

    // Initialize and start a mini-game
    start(game, container, onComplete) {
        this.currentGame = game;
        this.score = 0;
        this.gameData = {};
        this.onComplete = onComplete;
        this.timeRemaining = game.duration;

        // Clear container
        container.innerHTML = '';

        // Render game based on type
        switch (game.id) {
            case 'tapSpeed':
                this.renderTapSpeed(container);
                break;
            case 'memory':
                this.renderMemory(container);
                break;
            case 'reaction':
                this.renderReaction(container);
                break;
            case 'sequence':
                this.renderSequence(container);
                break;
            case 'mathQuiz':
                this.renderMathQuiz(container);
                break;
        }

        // Start timer
        this.startTimer(container);
    },

    // Start the countdown timer
    startTimer(container) {
        const timerEl = document.createElement('div');
        timerEl.className = 'minigame-timer';
        timerEl.innerHTML = `<span class="time">${this.timeRemaining}</span>s`;
        container.insertBefore(timerEl, container.firstChild);

        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            timerEl.querySelector('.time').textContent = this.timeRemaining;

            if (this.timeRemaining <= 5) {
                timerEl.classList.add('warning');
                Audio.play('countdown');
            }

            if (this.timeRemaining <= 0) {
                this.end();
            }
        }, 1000);
    },

    // End the mini-game
    end() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        if (this.onComplete) {
            this.onComplete(this.score);
        }
    },

    // ===== TAP SPEED GAME =====
    renderTapSpeed(container) {
        this.gameData.taps = 0;

        const html = `
            <div class="minigame-container">
                <div class="tap-area" id="tap-target">
                    👆
                </div>
                <div class="tap-counter" id="tap-counter">0</div>
                <p class="minigame-hint">${this.getDescription()}</p>
            </div>
        `;
        container.innerHTML += html;

        const tapTarget = container.querySelector('#tap-target');
        const tapCounter = container.querySelector('#tap-counter');

        const handleTap = (e) => {
            e.preventDefault();
            this.gameData.taps++;
            this.score = this.gameData.taps;
            tapCounter.textContent = this.gameData.taps;
            tapTarget.classList.add('active');
            Audio.play('minigameTap');
            Audio.vibrate(20);
            setTimeout(() => tapTarget.classList.remove('active'), 100);
        };

        tapTarget.addEventListener('touchstart', handleTap);
        tapTarget.addEventListener('mousedown', handleTap);
    },

    // ===== MEMORY GAME =====
    renderMemory(container) {
        const emojis = ['🎮', '🎲', '🎯', '🎪', '🎨', '🎭', '🎪', '🎯'];
        const shuffled = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

        this.gameData = {
            cards: shuffled,
            flipped: [],
            matched: [],
            canFlip: true
        };

        let html = `
            <div class="minigame-container">
                <div class="memory-grid">
        `;

        shuffled.forEach((emoji, index) => {
            html += `<div class="memory-card" data-index="${index}" data-emoji="${emoji}">❓</div>`;
        });

        html += `
                </div>
                <div class="memory-score">
                    <span data-i18n="matches">Matches:</span> <span id="memory-matches">0</span>/8
                </div>
            </div>
        `;

        container.innerHTML += html;

        const cards = container.querySelectorAll('.memory-card');
        cards.forEach(card => {
            card.addEventListener('click', () => this.handleMemoryClick(card, container));
        });
    },

    handleMemoryClick(card, container) {
        if (!this.gameData.canFlip) return;
        if (this.gameData.flipped.includes(card)) return;
        if (this.gameData.matched.includes(parseInt(card.dataset.index))) return;

        // Flip card
        card.textContent = card.dataset.emoji;
        card.classList.add('flipped');
        this.gameData.flipped.push(card);
        Audio.play('click');

        if (this.gameData.flipped.length === 2) {
            this.gameData.canFlip = false;
            const [card1, card2] = this.gameData.flipped;

            if (card1.dataset.emoji === card2.dataset.emoji) {
                // Match!
                this.gameData.matched.push(parseInt(card1.dataset.index));
                this.gameData.matched.push(parseInt(card2.dataset.index));
                card1.classList.add('matched');
                card2.classList.add('matched');
                this.score = this.gameData.matched.length / 2;
                container.querySelector('#memory-matches').textContent = this.score;
                Audio.play('success');

                if (this.gameData.matched.length === 16) {
                    // All matched - bonus for finishing early
                    this.score += this.timeRemaining;
                    this.end();
                }

                this.gameData.flipped = [];
                this.gameData.canFlip = true;
            } else {
                // No match
                setTimeout(() => {
                    card1.textContent = '❓';
                    card2.textContent = '❓';
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    this.gameData.flipped = [];
                    this.gameData.canFlip = true;
                }, 800);
            }
        }
    },

    // ===== REACTION GAME =====
    renderReaction(container) {
        this.gameData = {
            state: 'waiting',
            startTime: 0,
            reactions: [],
            round: 0,
            maxRounds: 5
        };

        const html = `
            <div class="minigame-container">
                <div class="reaction-display" id="reaction-target">
                    ${I18n.t('reactFast')}
                </div>
                <div class="reaction-info">
                    <span data-i18n="round">Round:</span> <span id="reaction-round">0</span>/5
                </div>
                <div class="reaction-time" id="reaction-time"></div>
            </div>
        `;

        container.innerHTML += html;

        const target = container.querySelector('#reaction-target');
        this.startReactionRound(target, container);

        target.addEventListener('click', () => this.handleReactionClick(target, container));
    },

    startReactionRound(target, container) {
        this.gameData.state = 'waiting';
        target.classList.remove('ready');
        target.textContent = I18n.t('reactFast');
        target.style.background = '#e74c3c';

        const delay = 1000 + Math.random() * 3000;
        setTimeout(() => {
            if (this.gameData.round < this.gameData.maxRounds && this.timeRemaining > 0) {
                this.gameData.state = 'ready';
                this.gameData.startTime = Date.now();
                target.classList.add('ready');
                target.textContent = 'TAP!';
                target.style.background = '#2ecc71';
                Audio.play('countdownFinal');
            }
        }, delay);
    },

    handleReactionClick(target, container) {
        if (this.gameData.state === 'ready') {
            const reactionTime = Date.now() - this.gameData.startTime;
            this.gameData.reactions.push(reactionTime);
            this.gameData.round++;

            container.querySelector('#reaction-round').textContent = this.gameData.round;
            container.querySelector('#reaction-time').textContent = `${reactionTime}ms`;

            // Score based on reaction time (lower is better)
            const points = Math.max(0, 500 - reactionTime);
            this.score += points;

            Audio.play('success');

            if (this.gameData.round < this.gameData.maxRounds) {
                setTimeout(() => this.startReactionRound(target, container), 500);
            } else {
                // Calculate average
                const avg = this.gameData.reactions.reduce((a, b) => a + b, 0) / this.gameData.reactions.length;
                container.querySelector('#reaction-time').textContent = `Avg: ${Math.round(avg)}ms`;
            }
        } else if (this.gameData.state === 'waiting') {
            // Tapped too early!
            Audio.play('error');
            Audio.vibrate(100);
            this.score = Math.max(0, this.score - 100);
        }
    },

    // ===== SEQUENCE GAME =====
    renderSequence(container) {
        const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f'];

        this.gameData = {
            sequence: [],
            playerSequence: [],
            level: 1,
            isShowingSequence: false,
            colors: colors
        };

        const html = `
            <div class="minigame-container">
                <div class="sequence-grid">
                    ${colors.map((color, i) => `
                        <div class="sequence-btn" data-index="${i}" style="background: ${color}"></div>
                    `).join('')}
                </div>
                <div class="sequence-info">
                    <span>Level:</span> <span id="sequence-level">1</span>
                </div>
            </div>
        `;

        container.innerHTML += html;

        const buttons = container.querySelectorAll('.sequence-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => this.handleSequenceClick(parseInt(btn.dataset.index), container));
        });

        // Start first sequence
        setTimeout(() => this.showSequence(container), 1000);
    },

    showSequence(container) {
        this.gameData.isShowingSequence = true;
        this.gameData.playerSequence = [];

        // Add new item to sequence
        this.gameData.sequence.push(Math.floor(Math.random() * 4));

        const buttons = container.querySelectorAll('.sequence-btn');

        // Show sequence
        this.gameData.sequence.forEach((index, i) => {
            setTimeout(() => {
                const btn = buttons[index];
                btn.classList.add('active');
                Audio.playTone(300 + index * 100, 0.3);
                setTimeout(() => btn.classList.remove('active'), 300);

                if (i === this.gameData.sequence.length - 1) {
                    setTimeout(() => {
                        this.gameData.isShowingSequence = false;
                    }, 500);
                }
            }, i * 600);
        });
    },

    handleSequenceClick(index, container) {
        if (this.gameData.isShowingSequence) return;

        const buttons = container.querySelectorAll('.sequence-btn');
        buttons[index].classList.add('active');
        Audio.playTone(300 + index * 100, 0.2);
        setTimeout(() => buttons[index].classList.remove('active'), 200);

        this.gameData.playerSequence.push(index);

        // Check sequence
        const currentIndex = this.gameData.playerSequence.length - 1;
        if (this.gameData.playerSequence[currentIndex] !== this.gameData.sequence[currentIndex]) {
            // Wrong!
            Audio.play('error');
            Audio.vibrate(200);
            this.score = (this.gameData.level - 1) * 10;
            // Reset
            this.gameData.sequence = [];
            this.gameData.level = 1;
            container.querySelector('#sequence-level').textContent = this.gameData.level;
            setTimeout(() => this.showSequence(container), 1000);
        } else if (this.gameData.playerSequence.length === this.gameData.sequence.length) {
            // Correct sequence!
            Audio.play('success');
            this.score = this.gameData.level * 10;
            this.gameData.level++;
            container.querySelector('#sequence-level').textContent = this.gameData.level;
            setTimeout(() => this.showSequence(container), 1000);
        }
    },

    // ===== MATH QUIZ GAME =====
    renderMathQuiz(container) {
        this.gameData = {
            currentAnswer: 0,
            solved: 0
        };

        const html = `
            <div class="minigame-container">
                <div class="math-equation" id="math-equation"></div>
                <input type="number" class="math-input" id="math-input" inputmode="numeric" pattern="[0-9]*">
                <button class="btn btn-primary" id="math-submit">OK</button>
                <div class="math-score">
                    <span>Solved:</span> <span id="math-solved">0</span>
                </div>
            </div>
        `;

        container.innerHTML += html;

        const input = container.querySelector('#math-input');
        const submit = container.querySelector('#math-submit');

        this.generateMathProblem(container);

        submit.addEventListener('click', () => this.checkMathAnswer(container));
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkMathAnswer(container);
        });
    },

    generateMathProblem(container) {
        const operations = ['+', '-', '*'];
        const op = operations[Math.floor(Math.random() * operations.length)];

        let a, b;
        switch (op) {
            case '+':
                a = Math.floor(Math.random() * 50) + 1;
                b = Math.floor(Math.random() * 50) + 1;
                this.gameData.currentAnswer = a + b;
                break;
            case '-':
                a = Math.floor(Math.random() * 50) + 20;
                b = Math.floor(Math.random() * a);
                this.gameData.currentAnswer = a - b;
                break;
            case '*':
                a = Math.floor(Math.random() * 12) + 1;
                b = Math.floor(Math.random() * 12) + 1;
                this.gameData.currentAnswer = a * b;
                break;
        }

        container.querySelector('#math-equation').textContent = `${a} ${op} ${b} = ?`;
        container.querySelector('#math-input').value = '';
        container.querySelector('#math-input').focus();
    },

    checkMathAnswer(container) {
        const input = container.querySelector('#math-input');
        const answer = parseInt(input.value);

        if (answer === this.gameData.currentAnswer) {
            Audio.play('success');
            this.gameData.solved++;
            this.score = this.gameData.solved * 20;
            container.querySelector('#math-solved').textContent = this.gameData.solved;
            this.generateMathProblem(container);
        } else {
            Audio.play('error');
            Audio.vibrate(100);
            input.value = '';
            input.classList.add('shake');
            setTimeout(() => input.classList.remove('shake'), 500);
        }
    },

    // Stop any running game
    stop() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
};
