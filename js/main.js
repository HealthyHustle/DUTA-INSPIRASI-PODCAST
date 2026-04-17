const GameMain = {
    playerName: '',
    totalScore: 0,
    currentMiniGameIndex: 0,
    miniGames: [TebakGambarGame, BerhitungGame, TebakProvinsiGame],
    isGameOver: false,

    init: function() {
        this.bindEvents();
        this.initFirebaseListeners();
    },

    bindEvents: function() {
        document.getElementById('btn-start').onclick = () => this.handleStart();
        document.getElementById('btn-view-leaderboard').onclick = () => UI.transitionTo('leaderboard');
        document.getElementById('btn-retry').onclick = () => location.reload();
        
        // New: Transition to podium from score screen
        document.getElementById('btn-show-podium').onclick = () => {
            const players = this.allPlayers || [];
            UI.transitionTo('result', () => {
                setTimeout(() => {
                    const top3 = Leaderboard.getTop3(players);
                    UI.showPodium(top3, this.playerName);
                }, 500);
            });
        };
    },

    initFirebaseListeners: function() {
        // Synchronize Global Timer
        FBService.listenToTimer((timerData) => {
            if (timerData && !this.isGameOver) {
                GlobalTimer.start(timerData, () => this.forceFinish());
            }
        });

        // Uncomment this to initialize the timer for the first time
        // FBService.initGlobalTimer(5); 

        // Listen for leaderboard updates
        FBService.onLeaderboardUpdate((players) => {
            this.allPlayers = players;
            Leaderboard.update(players, this.playerName);
        });
    },

    handleStart: function() {
        const nameInput = document.getElementById('player-name');
        const name = nameInput.value.trim();

        if (name === '') {
            alert('Silakan masukkan nama Anda terlebih dahulu!');
            nameInput.focus();
            return;
        }

        this.playerName = name;
        UI.transitionTo('game', () => this.startNextMiniGame());
    },

    startNextMiniGame: function() {
        if (this.currentMiniGameIndex >= this.miniGames.length) {
            this.finishGame();
            return;
        }

        const game = this.miniGames[this.currentMiniGameIndex];
        const container = document.getElementById('game-content');
        const titleEl = document.getElementById('game-round-title');
        
        // Update Title UI
        const titles = ['Tebak Gambar', 'Game Berhitung', 'Tebak Provinsi'];
        titleEl.innerText = titles[this.currentMiniGameIndex];

        game.init(container, () => {
            this.currentMiniGameIndex++;
            this.startNextMiniGame();
        });
    },

    addScore: function(points) {
        this.totalScore += points;
        UI.updateScore(this.totalScore);
    },

    finishGame: async function() {
        if (this.isGameOver) return;
        this.isGameOver = true;

        // Stop Timer
        GlobalTimer.stop();

        // Transition to Score Result Screen immediately for better UX
        UI.transitionTo('scoreResult', () => {
            UI.showIndividualResult(this.playerName, this.totalScore);
        });

        // Save to Firebase in the background
        try {
            await FBService.saveScore(this.playerName, this.totalScore);
        } catch (error) {
            console.error("Firebase save failed:", error);
            // We still proceed since UI is already transitioned
        }
    },

    forceFinish: function() {
        if (!this.isGameOver) {
            alert('Waktu habis! Menghitung skor akhir...');
            this.finishGame();
        }
    }
};

// Start the app
window.onload = () => GameMain.init();
