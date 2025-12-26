// Internationalization System
const I18n = {
    currentLang: 'en',

    translations: {
        en: {
            // General
            gameTitle: "Million Dollar Secret",
            selectLanguage: "Select your language",
            changeLanguage: "Change Language",

            // Menu
            createRoom: "Create Room",
            joinRoom: "Join Room",
            howToPlay: "How to Play",
            settings: "Settings",

            // Create/Join
            yourName: "Your Name",
            avatar: "Avatar",
            roomCode: "Room Code",
            numberOfRounds: "Number of Rounds",
            createAndStart: "Create Room",
            joinGame: "Join Game",

            // Lobby
            lobby: "Lobby",
            minPlayers: "Minimum players:",
            maxPlayers: "Maximum players:",
            startGame: "Start Game",
            leaveRoom: "Leave Room",
            host: "Host",
            waiting: "Waiting...",
            ready: "Ready",
            copied: "Copied!",
            needMorePlayers: "Need at least 4 players to start",

            // Game
            round: "Round",
            phase: "Phase",
            points: "Points",

            // Phases
            phaseRoleReveal: "Role Reveal",
            phaseMission: "Secret Mission",
            phaseDiscussion: "Discussion",
            phaseMinigame: "Challenge",
            phaseTrophyRoom: "Trophy Room",
            phaseVoting: "Voting",
            phaseResults: "Results",
            phaseElimination: "Elimination",

            // Roles
            millionaire: "The Millionaire",
            hunter: "Hunter",
            millionaireDesc: "You have the million dollars! Complete your secret missions and survive the votes to win. Use your powers wisely to protect yourself.",
            hunterDesc: "Find the millionaire! Vote correctly to earn points. Work together with other hunters to unmask the secret millionaire.",

            // Powers
            usePower: "Use Power",
            powerShield: "Shield",
            powerShieldDesc: "Protect yourself from one elimination vote",
            powerRedirect: "Redirect",
            powerRedirectDesc: "Redirect 2 votes against you to another player",
            powerCloak: "Cloak",
            powerCloakDesc: "Hide your vote from the results reveal",
            powerInsight: "Insight",
            powerInsightDesc: "See how one player voted",
            powersRemaining: "uses remaining",

            // Voting
            voteTitle: "Who is the Millionaire?",
            castVote: "Cast Vote",
            voteLocked: "Vote Locked",
            waitingForVotes: "Waiting for other players...",
            votes: "votes",
            youVoted: "You voted for",
            eliminated: "Eliminated",
            safe: "Safe",
            revealed: "Millionaire Found!",

            // Missions
            secretMission: "Secret Mission",
            missionComplete: "Mission Complete!",
            missionFailed: "Mission Failed",
            understood: "Understood",
            bonusPoints: "Bonus Points",

            // Trophy Room
            trophyRoom: "Trophy Room",
            clueReceived: "You received a clue!",
            clueAbout: "Clue about the Millionaire",
            cluePersonal: "Personal Trait",
            clueMission: "Mission Related",

            // Mini-games
            challenge: "Challenge",
            tapFast: "Tap as fast as you can!",
            memoryMatch: "Match the pairs!",
            typeWord: "Type the word!",
            reactFast: "Tap when it turns green!",
            yourScore: "Your Score",
            teamWins: "Your team wins!",
            teamLoses: "Other team wins",

            // Results
            gameOver: "Game Over!",
            winner: "Winner",
            finalScores: "Final Scores",
            playAgain: "Play Again",
            backToMenu: "Back to Menu",
            youWon: "You Won!",
            youLost: "Game Over",
            millionaireWon: "The Millionaire escaped with the money!",
            huntersWon: "The Hunters found the Millionaire!",

            // Points
            pointsEarned: "points earned",
            pointsLost: "points lost",
            survivalBonus: "Survival Bonus",
            correctVote: "Correct Vote",
            wrongVote: "Wrong Vote",
            missionBonus: "Mission Bonus",
            minigameWin: "Challenge Win",
            millionaireFound: "Millionaire Found",
            millionaireEscaped: "Escaped Detection",

            // Settings
            soundEffects: "Sound Effects",
            vibration: "Vibration",
            darkMode: "Dark Mode",

            // How to Play
            howToPlayTitle: "How to Play",
            howToPlayIntro: "Million Dollar Secret is a social deduction game where one player secretly holds the million dollars and must survive elimination while completing secret missions.",
            howToPlayRoles: "Roles",
            howToPlayRolesText: "At the start, one random player becomes the Millionaire. Everyone else becomes Hunters trying to find them.",
            howToPlayRounds: "Rounds",
            howToPlayRoundsText: "Each round has multiple phases: Discussion, Challenges, Trophy Room, and Voting. The Millionaire must blend in while completing secret missions.",
            howToPlayMissions: "Missions",
            howToPlayMissionsText: "The Millionaire receives secret missions each round. Complete them for bonus points, but be careful not to get caught!",
            howToPlayVoting: "Voting",
            howToPlayVotingText: "Players vote to eliminate who they think is the Millionaire. Wrong votes lose points, correct votes earn points.",
            howToPlayPowers: "Powers",
            howToPlayPowersText: "The Millionaire has special powers: Shield (block one vote), Redirect (move votes), Cloak (hide your vote), and Insight (see someone's vote).",
            howToPlayWinning: "Winning",
            howToPlayWinningText: "The player with the most points at the end wins! Earn points by voting correctly, completing missions, winning challenges, and surviving rounds.",

            // Errors/Messages
            connectionLost: "Connection lost",
            reconnecting: "Reconnecting...",
            roomNotFound: "Room not found",
            roomFull: "Room is full",
            gameInProgress: "Game already in progress",
            nameTooShort: "Name must be at least 2 characters",
            invalidCode: "Invalid room code",
            connecting: "Connecting...",
            playerJoined: "joined the room",
            playerLeft: "left the room",
            youAreHost: "You are now the host",
        },

        pt: {
            // Geral
            gameTitle: "O Segredo do Milhão",
            selectLanguage: "Selecione seu idioma",
            changeLanguage: "Mudar Idioma",

            // Menu
            createRoom: "Criar Sala",
            joinRoom: "Entrar na Sala",
            howToPlay: "Como Jogar",
            settings: "Configurações",

            // Create/Join
            yourName: "Seu Nome",
            avatar: "Avatar",
            roomCode: "Código da Sala",
            numberOfRounds: "Número de Rodadas",
            createAndStart: "Criar Sala",
            joinGame: "Entrar no Jogo",

            // Lobby
            lobby: "Sala de Espera",
            minPlayers: "Mínimo de jogadores:",
            maxPlayers: "Máximo de jogadores:",
            startGame: "Iniciar Jogo",
            leaveRoom: "Sair da Sala",
            host: "Anfitrião",
            waiting: "Aguardando...",
            ready: "Pronto",
            copied: "Copiado!",
            needMorePlayers: "Precisa de pelo menos 4 jogadores",

            // Jogo
            round: "Rodada",
            phase: "Fase",
            points: "Pontos",

            // Fases
            phaseRoleReveal: "Revelação de Papel",
            phaseMission: "Missão Secreta",
            phaseDiscussion: "Discussão",
            phaseMinigame: "Desafio",
            phaseTrophyRoom: "Sala dos Troféus",
            phaseVoting: "Votação",
            phaseResults: "Resultados",
            phaseElimination: "Eliminação",

            // Papéis
            millionaire: "O Milionário",
            hunter: "Caçador",
            millionaireDesc: "Você tem o milhão! Complete suas missões secretas e sobreviva às votações para vencer. Use seus poderes com sabedoria.",
            hunterDesc: "Encontre o milionário! Vote corretamente para ganhar pontos. Trabalhe com outros caçadores para desmascarar o milionário secreto.",

            // Poderes
            usePower: "Usar Poder",
            powerShield: "Escudo",
            powerShieldDesc: "Proteja-se de um voto de eliminação",
            powerRedirect: "Redirecionar",
            powerRedirectDesc: "Redirecione 2 votos contra você para outro jogador",
            powerCloak: "Camuflagem",
            powerCloakDesc: "Esconda seu voto na revelação de resultados",
            powerInsight: "Visão",
            powerInsightDesc: "Veja como um jogador votou",
            powersRemaining: "usos restantes",

            // Votação
            voteTitle: "Quem é o Milionário?",
            castVote: "Votar",
            voteLocked: "Voto Confirmado",
            waitingForVotes: "Aguardando outros jogadores...",
            votes: "votos",
            youVoted: "Você votou em",
            eliminated: "Eliminado",
            safe: "Salvo",
            revealed: "Milionário Encontrado!",

            // Missões
            secretMission: "Missão Secreta",
            missionComplete: "Missão Completa!",
            missionFailed: "Missão Falhou",
            understood: "Entendido",
            bonusPoints: "Pontos Bônus",

            // Sala dos Troféus
            trophyRoom: "Sala dos Troféus",
            clueReceived: "Você recebeu uma pista!",
            clueAbout: "Pista sobre o Milionário",
            cluePersonal: "Característica Pessoal",
            clueMission: "Relacionada à Missão",

            // Mini-games
            challenge: "Desafio",
            tapFast: "Toque o mais rápido possível!",
            memoryMatch: "Encontre os pares!",
            typeWord: "Digite a palavra!",
            reactFast: "Toque quando ficar verde!",
            yourScore: "Sua Pontuação",
            teamWins: "Seu time venceu!",
            teamLoses: "Outro time venceu",

            // Resultados
            gameOver: "Fim de Jogo!",
            winner: "Vencedor",
            finalScores: "Pontuação Final",
            playAgain: "Jogar Novamente",
            backToMenu: "Voltar ao Menu",
            youWon: "Você Venceu!",
            youLost: "Fim de Jogo",
            millionaireWon: "O Milionário escapou com o dinheiro!",
            huntersWon: "Os Caçadores encontraram o Milionário!",

            // Pontos
            pointsEarned: "pontos ganhos",
            pointsLost: "pontos perdidos",
            survivalBonus: "Bônus de Sobrevivência",
            correctVote: "Voto Correto",
            wrongVote: "Voto Errado",
            missionBonus: "Bônus de Missão",
            minigameWin: "Vitória no Desafio",
            millionaireFound: "Milionário Encontrado",
            millionaireEscaped: "Escapou da Detecção",

            // Configurações
            soundEffects: "Efeitos Sonoros",
            vibration: "Vibração",
            darkMode: "Modo Escuro",

            // Como Jogar
            howToPlayTitle: "Como Jogar",
            howToPlayIntro: "O Segredo do Milhão é um jogo social de dedução onde um jogador secretamente possui o milhão e deve sobreviver à eliminação enquanto completa missões secretas.",
            howToPlayRoles: "Papéis",
            howToPlayRolesText: "No início, um jogador aleatório se torna o Milionário. Todos os outros se tornam Caçadores tentando encontrá-lo.",
            howToPlayRounds: "Rodadas",
            howToPlayRoundsText: "Cada rodada tem várias fases: Discussão, Desafios, Sala dos Troféus e Votação. O Milionário deve se misturar enquanto completa missões secretas.",
            howToPlayMissions: "Missões",
            howToPlayMissionsText: "O Milionário recebe missões secretas a cada rodada. Complete-as para pontos bônus, mas cuidado para não ser pego!",
            howToPlayVoting: "Votação",
            howToPlayVotingText: "Jogadores votam para eliminar quem acham que é o Milionário. Votos errados perdem pontos, votos corretos ganham pontos.",
            howToPlayPowers: "Poderes",
            howToPlayPowersText: "O Milionário tem poderes especiais: Escudo (bloqueia um voto), Redirecionar (move votos), Camuflagem (esconde seu voto) e Visão (vê o voto de alguém).",
            howToPlayWinning: "Vitória",
            howToPlayWinningText: "O jogador com mais pontos no final vence! Ganhe pontos votando corretamente, completando missões, vencendo desafios e sobrevivendo às rodadas.",

            // Erros/Mensagens
            connectionLost: "Conexão perdida",
            reconnecting: "Reconectando...",
            roomNotFound: "Sala não encontrada",
            roomFull: "Sala cheia",
            gameInProgress: "Jogo já em andamento",
            nameTooShort: "Nome deve ter pelo menos 2 caracteres",
            invalidCode: "Código de sala inválido",
            connecting: "Conectando...",
            playerJoined: "entrou na sala",
            playerLeft: "saiu da sala",
            youAreHost: "Você agora é o anfitrião",
        },

        es: {
            // General
            gameTitle: "El Secreto del Millón",
            selectLanguage: "Selecciona tu idioma",
            changeLanguage: "Cambiar Idioma",

            // Menu
            createRoom: "Crear Sala",
            joinRoom: "Unirse a Sala",
            howToPlay: "Cómo Jugar",
            settings: "Configuración",

            // Create/Join
            yourName: "Tu Nombre",
            avatar: "Avatar",
            roomCode: "Código de Sala",
            numberOfRounds: "Número de Rondas",
            createAndStart: "Crear Sala",
            joinGame: "Unirse al Juego",

            // Lobby
            lobby: "Sala de Espera",
            minPlayers: "Mínimo de jugadores:",
            maxPlayers: "Máximo de jugadores:",
            startGame: "Iniciar Juego",
            leaveRoom: "Salir de la Sala",
            host: "Anfitrión",
            waiting: "Esperando...",
            ready: "Listo",
            copied: "¡Copiado!",
            needMorePlayers: "Se necesitan al menos 4 jugadores",

            // Juego
            round: "Ronda",
            phase: "Fase",
            points: "Puntos",

            // Fases
            phaseRoleReveal: "Revelación de Rol",
            phaseMission: "Misión Secreta",
            phaseDiscussion: "Discusión",
            phaseMinigame: "Desafío",
            phaseTrophyRoom: "Sala de Trofeos",
            phaseVoting: "Votación",
            phaseResults: "Resultados",
            phaseElimination: "Eliminación",

            // Roles
            millionaire: "El Millonario",
            hunter: "Cazador",
            millionaireDesc: "¡Tienes el millón! Completa tus misiones secretas y sobrevive a las votaciones para ganar. Usa tus poderes sabiamente.",
            hunterDesc: "¡Encuentra al millonario! Vota correctamente para ganar puntos. Trabaja con otros cazadores para desenmascarar al millonario secreto.",

            // Poderes
            usePower: "Usar Poder",
            powerShield: "Escudo",
            powerShieldDesc: "Protégete de un voto de eliminación",
            powerRedirect: "Redirigir",
            powerRedirectDesc: "Redirige 2 votos en tu contra a otro jugador",
            powerCloak: "Camuflaje",
            powerCloakDesc: "Oculta tu voto en la revelación de resultados",
            powerInsight: "Visión",
            powerInsightDesc: "Ve cómo votó un jugador",
            powersRemaining: "usos restantes",

            // Votación
            voteTitle: "¿Quién es el Millonario?",
            castVote: "Votar",
            voteLocked: "Voto Confirmado",
            waitingForVotes: "Esperando a otros jugadores...",
            votes: "votos",
            youVoted: "Votaste por",
            eliminated: "Eliminado",
            safe: "A Salvo",
            revealed: "¡Millonario Encontrado!",

            // Misiones
            secretMission: "Misión Secreta",
            missionComplete: "¡Misión Completa!",
            missionFailed: "Misión Fallida",
            understood: "Entendido",
            bonusPoints: "Puntos Extra",

            // Sala de Trofeos
            trophyRoom: "Sala de Trofeos",
            clueReceived: "¡Recibiste una pista!",
            clueAbout: "Pista sobre el Millonario",
            cluePersonal: "Rasgo Personal",
            clueMission: "Relacionada a la Misión",

            // Mini-games
            challenge: "Desafío",
            tapFast: "¡Toca lo más rápido posible!",
            memoryMatch: "¡Encuentra los pares!",
            typeWord: "¡Escribe la palabra!",
            reactFast: "¡Toca cuando se ponga verde!",
            yourScore: "Tu Puntuación",
            teamWins: "¡Tu equipo gana!",
            teamLoses: "El otro equipo gana",

            // Resultados
            gameOver: "¡Fin del Juego!",
            winner: "Ganador",
            finalScores: "Puntuación Final",
            playAgain: "Jugar de Nuevo",
            backToMenu: "Volver al Menú",
            youWon: "¡Ganaste!",
            youLost: "Fin del Juego",
            millionaireWon: "¡El Millonario escapó con el dinero!",
            huntersWon: "¡Los Cazadores encontraron al Millonario!",

            // Puntos
            pointsEarned: "puntos ganados",
            pointsLost: "puntos perdidos",
            survivalBonus: "Bono de Supervivencia",
            correctVote: "Voto Correcto",
            wrongVote: "Voto Incorrecto",
            missionBonus: "Bono de Misión",
            minigameWin: "Victoria en Desafío",
            millionaireFound: "Millonario Encontrado",
            millionaireEscaped: "Escapó de la Detección",

            // Configuración
            soundEffects: "Efectos de Sonido",
            vibration: "Vibración",
            darkMode: "Modo Oscuro",

            // Cómo Jugar
            howToPlayTitle: "Cómo Jugar",
            howToPlayIntro: "El Secreto del Millón es un juego social de deducción donde un jugador secretamente posee el millón y debe sobrevivir a la eliminación mientras completa misiones secretas.",
            howToPlayRoles: "Roles",
            howToPlayRolesText: "Al inicio, un jugador aleatorio se convierte en el Millonario. Todos los demás se convierten en Cazadores tratando de encontrarlo.",
            howToPlayRounds: "Rondas",
            howToPlayRoundsText: "Cada ronda tiene varias fases: Discusión, Desafíos, Sala de Trofeos y Votación. El Millonario debe mezclarse mientras completa misiones secretas.",
            howToPlayMissions: "Misiones",
            howToPlayMissionsText: "El Millonario recibe misiones secretas cada ronda. ¡Complétalas para puntos extra, pero cuidado de no ser descubierto!",
            howToPlayVoting: "Votación",
            howToPlayVotingText: "Los jugadores votan para eliminar a quien creen que es el Millonario. Votos incorrectos pierden puntos, votos correctos ganan puntos.",
            howToPlayPowers: "Poderes",
            howToPlayPowersText: "El Millonario tiene poderes especiales: Escudo (bloquea un voto), Redirigir (mueve votos), Camuflaje (oculta tu voto) y Visión (ve el voto de alguien).",
            howToPlayWinning: "Victoria",
            howToPlayWinningText: "¡El jugador con más puntos al final gana! Gana puntos votando correctamente, completando misiones, ganando desafíos y sobreviviendo rondas.",

            // Errores/Mensajes
            connectionLost: "Conexión perdida",
            reconnecting: "Reconectando...",
            roomNotFound: "Sala no encontrada",
            roomFull: "Sala llena",
            gameInProgress: "Juego ya en progreso",
            nameTooShort: "El nombre debe tener al menos 2 caracteres",
            invalidCode: "Código de sala inválido",
            connecting: "Conectando...",
            playerJoined: "se unió a la sala",
            playerLeft: "salió de la sala",
            youAreHost: "Ahora eres el anfitrión",
        }
    },

    init() {
        const savedLang = localStorage.getItem('mds_language');
        if (savedLang && this.translations[savedLang]) {
            this.currentLang = savedLang;
        } else {
            // Try to detect browser language
            const browserLang = navigator.language.split('-')[0];
            if (this.translations[browserLang]) {
                this.currentLang = browserLang;
            }
        }
    },

    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('mds_language', lang);
            this.updateUI();
            return true;
        }
        return false;
    },

    t(key, replacements = {}) {
        let text = this.translations[this.currentLang]?.[key] ||
                   this.translations['en']?.[key] ||
                   key;

        // Replace placeholders like {name} with actual values
        Object.keys(replacements).forEach(placeholder => {
            text = text.replace(new RegExp(`{${placeholder}}`, 'g'), replacements[placeholder]);
        });

        return text;
    },

    updateUI() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });

        // Update document title
        document.title = this.t('gameTitle');

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;

        // Update language flag indicator
        const flags = { en: '🇺🇸', pt: '🇧🇷', es: '🇪🇸' };
        const flagEl = document.getElementById('current-language-flag');
        if (flagEl) {
            flagEl.textContent = flags[this.currentLang];
        }
    },

    getLanguageFlag(lang) {
        const flags = { en: '🇺🇸', pt: '🇧🇷', es: '🇪🇸' };
        return flags[lang] || '🌐';
    }
};

// Initialize on load
I18n.init();
