// Game Logic System
const GameLogic = {
    // Game configuration
    config: {
        minPlayers: 4,
        maxPlayers: 12,
        roundDuration: 180,        // 3 minutes discussion
        votingDuration: 60,        // 1 minute voting
        minigameDuration: 30,      // 30 seconds minigame
        revealDuration: 5,         // 5 seconds per reveal
    },

    // Point values
    points: {
        survivalBonus: 100,        // Millionaire surviving a round
        correctVote: 150,          // Hunter voting correctly
        wrongVote: -50,            // Hunter voting wrong
        missionComplete: 200,      // Completing a mission
        missionFailed: -100,       // Failing a mission
        minigameWin: 75,           // Winning a minigame
        foundMillionaire: 300,     // Eliminating the millionaire
        millionaireEscaped: 500,   // Millionaire surviving to the end
    },

    // Game state
    state: {
        phase: 'lobby',            // lobby, roleReveal, mission, discussion, minigame, trophyRoom, voting, results, gameOver
        round: 0,
        totalRounds: 3,
        players: [],               // All players
        millionaireId: null,       // Current millionaire player ID
        currentMission: null,      // Current mission for millionaire
        currentMinigame: null,     // Current minigame
        votes: {},                 // playerId -> votedForId
        eliminatedPlayers: [],     // List of eliminated player IDs
        clueReceiver: null,        // Player who receives the clue this round
        currentClue: null,         // Current clue
        timer: 0,                  // Current timer value
        minigameTeams: { a: [], b: [] },
        minigameScores: { a: 0, b: 0 },
        winningTeam: null,
        phaseData: {},             // Additional phase-specific data
    },

    // Missions database
    missions: {
        en: [
            { id: 1, text: "Get 3 different players to say the word 'money'", target: 3, keyword: 'money' },
            { id: 2, text: "Make at least 2 players laugh during the discussion", target: 2, action: 'laugh' },
            { id: 3, text: "Convince someone you're definitely NOT the millionaire", target: 1, action: 'convince' },
            { id: 4, text: "Get 2 players to agree on a suspect (not you)", target: 2, action: 'redirect' },
            { id: 5, text: "Mention a famous celebrity name 3 times naturally", target: 3, action: 'celebrity' },
            { id: 6, text: "Make someone suspicious of another player", target: 1, action: 'suspicion' },
            { id: 7, text: "Get 2 players to mention a specific color", target: 2, keyword: 'color' },
            { id: 8, text: "Successfully defend another player from accusations", target: 1, action: 'defend' },
            { id: 9, text: "Get everyone to look at a specific player at least once", target: 1, action: 'attention' },
            { id: 10, text: "Subtly change the topic of conversation 2 times", target: 2, action: 'topic' },
        ],
        pt: [
            { id: 1, text: "Faça 3 jogadores diferentes dizerem a palavra 'dinheiro'", target: 3, keyword: 'dinheiro' },
            { id: 2, text: "Faça pelo menos 2 jogadores rirem durante a discussão", target: 2, action: 'laugh' },
            { id: 3, text: "Convença alguém de que você definitivamente NÃO é o milionário", target: 1, action: 'convince' },
            { id: 4, text: "Faça 2 jogadores concordarem sobre um suspeito (não você)", target: 2, action: 'redirect' },
            { id: 5, text: "Mencione o nome de uma celebridade famosa 3 vezes naturalmente", target: 3, action: 'celebrity' },
            { id: 6, text: "Faça alguém suspeitar de outro jogador", target: 1, action: 'suspicion' },
            { id: 7, text: "Faça 2 jogadores mencionarem uma cor específica", target: 2, keyword: 'color' },
            { id: 8, text: "Defenda com sucesso outro jogador de acusações", target: 1, action: 'defend' },
            { id: 9, text: "Faça todos olharem para um jogador específico pelo menos uma vez", target: 1, action: 'attention' },
            { id: 10, text: "Mude sutilmente o tópico da conversa 2 vezes", target: 2, action: 'topic' },
        ],
        es: [
            { id: 1, text: "Haz que 3 jugadores diferentes digan la palabra 'dinero'", target: 3, keyword: 'dinero' },
            { id: 2, text: "Haz reír a al menos 2 jugadores durante la discusión", target: 2, action: 'laugh' },
            { id: 3, text: "Convence a alguien de que definitivamente NO eres el millonario", target: 1, action: 'convince' },
            { id: 4, text: "Haz que 2 jugadores estén de acuerdo sobre un sospechoso (no tú)", target: 2, action: 'redirect' },
            { id: 5, text: "Menciona el nombre de una celebridad famosa 3 veces naturalmente", target: 3, action: 'celebrity' },
            { id: 6, text: "Haz que alguien sospeche de otro jugador", target: 1, action: 'suspicion' },
            { id: 7, text: "Haz que 2 jugadores mencionen un color específico", target: 2, keyword: 'color' },
            { id: 8, text: "Defiende exitosamente a otro jugador de acusaciones", target: 1, action: 'defend' },
            { id: 9, text: "Haz que todos miren a un jugador específico al menos una vez", target: 1, action: 'attention' },
            { id: 10, text: "Cambia sutilmente el tema de conversación 2 veces", target: 2, action: 'topic' },
        ]
    },

    // Clues database
    clues: {
        en: [
            { type: 'personal', text: "The millionaire's avatar has a specific color" },
            { type: 'personal', text: "The millionaire's name has {count} letters" },
            { type: 'personal', text: "The millionaire joined the room in the first half" },
            { type: 'personal', text: "The millionaire joined the room in the second half" },
            { type: 'mission', text: "The millionaire is trying to make people say a specific word" },
            { type: 'mission', text: "The millionaire is trying to redirect suspicion" },
            { type: 'mission', text: "The millionaire seems overly defensive of others" },
            { type: 'behavior', text: "Watch who changes the topic frequently" },
            { type: 'behavior', text: "The millionaire might avoid eye contact" },
            { type: 'behavior', text: "Look for who asks the most questions" },
        ],
        pt: [
            { type: 'personal', text: "O avatar do milionário tem uma cor específica" },
            { type: 'personal', text: "O nome do milionário tem {count} letras" },
            { type: 'personal', text: "O milionário entrou na sala na primeira metade" },
            { type: 'personal', text: "O milionário entrou na sala na segunda metade" },
            { type: 'mission', text: "O milionário está tentando fazer as pessoas dizerem uma palavra específica" },
            { type: 'mission', text: "O milionário está tentando redirecionar suspeitas" },
            { type: 'mission', text: "O milionário parece excessivamente defensivo com os outros" },
            { type: 'behavior', text: "Observe quem muda de assunto frequentemente" },
            { type: 'behavior', text: "O milionário pode evitar contato visual" },
            { type: 'behavior', text: "Procure quem faz mais perguntas" },
        ],
        es: [
            { type: 'personal', text: "El avatar del millonario tiene un color específico" },
            { type: 'personal', text: "El nombre del millonario tiene {count} letras" },
            { type: 'personal', text: "El millonario se unió a la sala en la primera mitad" },
            { type: 'personal', text: "El millonario se unió a la sala en la segunda mitad" },
            { type: 'mission', text: "El millonario está tratando de hacer que la gente diga una palabra específica" },
            { type: 'mission', text: "El millonario está tratando de redirigir sospechas" },
            { type: 'mission', text: "El millonario parece excesivamente defensivo con los demás" },
            { type: 'behavior', text: "Observa quién cambia de tema frecuentemente" },
            { type: 'behavior', text: "El millonario podría evitar el contacto visual" },
            { type: 'behavior', text: "Busca quién hace más preguntas" },
        ]
    },

    // Millionaire powers
    powers: {
        shield: { uses: 1, used: false },      // Block one elimination
        redirect: { uses: 1, used: false },    // Redirect 2 votes
        cloak: { uses: 1, used: false },       // Hide your vote
        insight: { uses: 1, used: false }      // See one player's vote
    },

    // Initialize a new game
    initGame(players, totalRounds = 3) {
        this.state = {
            phase: 'roleReveal',
            round: 1,
            totalRounds: totalRounds,
            players: players.map(p => ({
                ...p,
                points: 0,
                isMillionaire: false,
                isEliminated: false,
                powers: null
            })),
            millionaireId: null,
            currentMission: null,
            currentMinigame: null,
            votes: {},
            eliminatedPlayers: [],
            clueReceiver: null,
            currentClue: null,
            timer: 0,
            minigameTeams: { a: [], b: [] },
            minigameScores: { a: 0, b: 0 },
            winningTeam: null,
            phaseData: {},
        };

        // Select random millionaire
        this.selectMillionaire();

        return this.state;
    },

    // Select a random millionaire from active players
    selectMillionaire() {
        const activePlayers = this.state.players.filter(p => !p.isEliminated);
        const randomIndex = Math.floor(Math.random() * activePlayers.length);
        const millionaire = activePlayers[randomIndex];

        this.state.millionaireId = millionaire.id;

        // Update player
        const playerIndex = this.state.players.findIndex(p => p.id === millionaire.id);
        this.state.players[playerIndex].isMillionaire = true;
        this.state.players[playerIndex].powers = { ...this.powers };

        // Select first mission
        this.selectMission();
    },

    // Select a random mission
    selectMission() {
        const lang = I18n.currentLang;
        const missions = this.missions[lang] || this.missions['en'];
        const randomIndex = Math.floor(Math.random() * missions.length);
        this.state.currentMission = {
            ...missions[randomIndex],
            progress: 0,
            completed: false
        };
    },

    // Generate a clue about the millionaire
    generateClue() {
        const lang = I18n.currentLang;
        const clues = this.clues[lang] || this.clues['en'];
        const millionaire = this.getMillionaire();

        // Get a random clue
        let clue = { ...clues[Math.floor(Math.random() * clues.length)] };

        // Replace placeholders
        if (clue.text.includes('{count}')) {
            clue.text = clue.text.replace('{count}', millionaire.name.length);
        }

        this.state.currentClue = clue;
        return clue;
    },

    // Get current millionaire player
    getMillionaire() {
        return this.state.players.find(p => p.id === this.state.millionaireId);
    },

    // Get active (non-eliminated) players
    getActivePlayers() {
        return this.state.players.filter(p => !p.isEliminated);
    },

    // Process phase transition
    nextPhase() {
        const phases = ['roleReveal', 'mission', 'discussion', 'minigame', 'trophyRoom', 'voting', 'results'];
        const currentIndex = phases.indexOf(this.state.phase);

        // Special handling for first round
        if (this.state.phase === 'roleReveal') {
            this.state.phase = 'mission';
            return this.state.phase;
        }

        if (this.state.phase === 'results') {
            // Check if game should end
            if (this.shouldEndGame()) {
                this.state.phase = 'gameOver';
                this.calculateFinalResults();
            } else {
                // Start new round
                this.state.round++;
                this.state.phase = 'mission';
                this.state.votes = {};

                // New mission for millionaire
                if (!this.getMillionaire()?.isEliminated) {
                    this.selectMission();
                } else {
                    // Select new millionaire if current one is eliminated
                    this.selectNewMillionaire();
                }
            }
        } else if (currentIndex < phases.length - 1) {
            this.state.phase = phases[currentIndex + 1];
        }

        // Phase-specific initialization
        this.initPhase(this.state.phase);

        return this.state.phase;
    },

    // Initialize phase-specific data
    initPhase(phase) {
        switch (phase) {
            case 'discussion':
                this.state.timer = this.config.roundDuration;
                break;

            case 'minigame':
                this.state.timer = this.config.minigameDuration;
                this.assignMinigameTeams();
                this.state.currentMinigame = Minigames.selectRandom();
                break;

            case 'trophyRoom':
                // Assign clue to winner of minigame
                if (this.state.winningTeam) {
                    const winningPlayers = this.state.minigameTeams[this.state.winningTeam];
                    this.state.clueReceiver = winningPlayers[Math.floor(Math.random() * winningPlayers.length)];
                    this.generateClue();
                }
                break;

            case 'voting':
                this.state.timer = this.config.votingDuration;
                this.state.votes = {};
                break;

            case 'results':
                this.processVotes();
                break;
        }
    },

    // Assign teams for minigame
    assignMinigameTeams() {
        const active = this.getActivePlayers();
        const shuffled = [...active].sort(() => Math.random() - 0.5);
        const mid = Math.ceil(shuffled.length / 2);

        this.state.minigameTeams = {
            a: shuffled.slice(0, mid).map(p => p.id),
            b: shuffled.slice(mid).map(p => p.id)
        };
        this.state.minigameScores = { a: 0, b: 0 };
        this.state.winningTeam = null;
    },

    // Record a vote
    castVote(playerId, votedForId) {
        if (this.state.phase !== 'voting') return false;

        const player = this.state.players.find(p => p.id === playerId);
        if (!player || player.isEliminated) return false;

        // Can't vote for yourself
        if (playerId === votedForId) return false;

        // Can't vote for eliminated players
        const target = this.state.players.find(p => p.id === votedForId);
        if (!target || target.isEliminated) return false;

        this.state.votes[playerId] = votedForId;
        return true;
    },

    // Process votes and determine elimination
    processVotes() {
        const voteCounts = {};
        const activePlayers = this.getActivePlayers();

        // Count votes
        Object.values(this.state.votes).forEach(votedForId => {
            voteCounts[votedForId] = (voteCounts[votedForId] || 0) + 1;
        });

        // Find player with most votes
        let maxVotes = 0;
        let eliminatedId = null;

        Object.entries(voteCounts).forEach(([playerId, votes]) => {
            if (votes > maxVotes) {
                maxVotes = votes;
                eliminatedId = playerId;
            }
        });

        // Check if millionaire uses shield
        const millionaire = this.getMillionaire();
        if (eliminatedId === this.state.millionaireId && millionaire.powers?.shield && !millionaire.powers.shield.used) {
            // Shield was auto-used (or can be manually triggered)
            // For now, keep it manual - handled in UI
        }

        // Eliminate the player
        if (eliminatedId) {
            this.eliminatePlayer(eliminatedId);
        }

        // Award points
        this.awardVotingPoints(eliminatedId);

        // Store results for display
        this.state.phaseData.voteCounts = voteCounts;
        this.state.phaseData.eliminatedId = eliminatedId;
        this.state.phaseData.wasMillionaire = eliminatedId === this.state.millionaireId;
    },

    // Eliminate a player
    eliminatePlayer(playerId) {
        const playerIndex = this.state.players.findIndex(p => p.id === playerId);
        if (playerIndex >= 0) {
            this.state.players[playerIndex].isEliminated = true;
            this.state.eliminatedPlayers.push(playerId);
        }
    },

    // Award points based on voting
    awardVotingPoints(eliminatedId) {
        const wasMillionaire = eliminatedId === this.state.millionaireId;

        this.state.players.forEach(player => {
            if (player.isEliminated && player.id !== eliminatedId) return;

            const votedFor = this.state.votes[player.id];

            if (player.isMillionaire) {
                // Millionaire survives - bonus points
                if (!player.isEliminated) {
                    player.points += this.points.survivalBonus;
                }
            } else {
                // Hunter
                if (votedFor === this.state.millionaireId) {
                    player.points += this.points.correctVote;
                    if (wasMillionaire) {
                        player.points += this.points.foundMillionaire;
                    }
                } else if (votedFor) {
                    player.points += this.points.wrongVote;
                }
            }
        });
    },

    // Award minigame points
    awardMinigamePoints(winnerId) {
        const player = this.state.players.find(p => p.id === winnerId);
        if (player) {
            player.points += this.points.minigameWin;
        }
    },

    // Complete a mission
    completeMission() {
        if (!this.state.currentMission) return;

        this.state.currentMission.completed = true;
        const millionaire = this.getMillionaire();
        if (millionaire) {
            millionaire.points += this.points.missionComplete;
        }
    },

    // Fail a mission
    failMission() {
        if (!this.state.currentMission) return;

        const millionaire = this.getMillionaire();
        if (millionaire) {
            millionaire.points += this.points.missionFailed;
        }
    },

    // Use a power
    usePower(playerId, powerType, targetId = null) {
        const player = this.state.players.find(p => p.id === playerId);
        if (!player || !player.isMillionaire || !player.powers) return false;

        const power = player.powers[powerType];
        if (!power || power.used) return false;

        switch (powerType) {
            case 'shield':
                // Block elimination - handled in processVotes
                power.used = true;
                break;

            case 'redirect':
                // Redirect 2 votes
                if (targetId) {
                    let redirected = 0;
                    for (const [voterId, votedFor] of Object.entries(this.state.votes)) {
                        if (votedFor === playerId && redirected < 2) {
                            this.state.votes[voterId] = targetId;
                            redirected++;
                        }
                    }
                    power.used = true;
                }
                break;

            case 'cloak':
                // Hide vote in results
                this.state.phaseData.cloakedVote = playerId;
                power.used = true;
                break;

            case 'insight':
                // See a player's vote
                if (targetId && this.state.votes[targetId]) {
                    power.used = true;
                    return this.state.votes[targetId];
                }
                break;
        }

        return true;
    },

    // Select new millionaire after elimination
    selectNewMillionaire() {
        const activePlayers = this.getActivePlayers();
        if (activePlayers.length === 0) return;

        // Clear old millionaire status
        this.state.players.forEach(p => {
            p.isMillionaire = false;
            p.powers = null;
        });

        // Select new one
        const randomIndex = Math.floor(Math.random() * activePlayers.length);
        const newMillionaire = activePlayers[randomIndex];

        this.state.millionaireId = newMillionaire.id;
        const playerIndex = this.state.players.findIndex(p => p.id === newMillionaire.id);
        this.state.players[playerIndex].isMillionaire = true;
        this.state.players[playerIndex].powers = { ...this.powers };

        this.selectMission();
    },

    // Check if game should end
    shouldEndGame() {
        const activePlayers = this.getActivePlayers();

        // Game ends if:
        // 1. All rounds completed
        if (this.state.round >= this.state.totalRounds) return true;

        // 2. Only 2 players remain
        if (activePlayers.length <= 2) return true;

        // 3. Millionaire was eliminated and it's the last round
        const millionaire = this.getMillionaire();
        if (millionaire?.isEliminated && this.state.round === this.state.totalRounds) return true;

        return false;
    },

    // Calculate final results
    calculateFinalResults() {
        const millionaire = this.getMillionaire();

        // Millionaire escape bonus if survived
        if (millionaire && !millionaire.isEliminated) {
            millionaire.points += this.points.millionaireEscaped;
        }

        // Sort players by points
        this.state.players.sort((a, b) => b.points - a.points);

        // Determine winner
        this.state.phaseData.winner = this.state.players[0];
        this.state.phaseData.millionaireEscaped = millionaire && !millionaire.isEliminated;
    },

    // Get rankings
    getRankings() {
        return [...this.state.players].sort((a, b) => b.points - a.points);
    },

    // Update minigame score
    updateMinigameScore(team, score) {
        this.state.minigameScores[team] = score;

        // Determine winner
        if (this.state.minigameScores.a > this.state.minigameScores.b) {
            this.state.winningTeam = 'a';
        } else if (this.state.minigameScores.b > this.state.minigameScores.a) {
            this.state.winningTeam = 'b';
        }
    },

    // Get player's team
    getPlayerTeam(playerId) {
        if (this.state.minigameTeams.a.includes(playerId)) return 'a';
        if (this.state.minigameTeams.b.includes(playerId)) return 'b';
        return null;
    },

    // Export state for syncing
    exportState() {
        return JSON.parse(JSON.stringify(this.state));
    },

    // Import state (for guests)
    importState(state) {
        this.state = state;
    }
};
