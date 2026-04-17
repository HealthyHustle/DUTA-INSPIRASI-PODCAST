const UI = {
    screens: {
        start: document.getElementById('start-screen'),
        transition: document.getElementById('transition-screen'),
        game: document.getElementById('game-screen'),
        scoreResult: document.getElementById('score-result-screen'),
        result: document.getElementById('result-screen'),
        leaderboard: document.getElementById('leaderboard-screen')
    },
    overlay: document.getElementById('screen-overlay'),
    scoreElement: document.getElementById('current-score'),
    
    showIndividualResult: function(name, score) {
        document.getElementById('final-player-name').innerText = name;
        const scoreEl = document.getElementById('final-total-score');
        this.animateValue(scoreEl, 0, score, 1500);
    },
    
    showScreen: function(screenName) {
        // Hide all screens
        Object.values(this.screens).forEach(screen => {
            screen.classList.add('hidden');
            screen.classList.remove('active');
        });

        // Show target screen
        const target = this.screens[screenName];
        if (target) {
            target.classList.remove('hidden');
            setTimeout(() => {
                target.classList.add('active');
            }, 50);
        }
    },

    transitionTo: function(screenName, callback, delay = 500) {
        this.overlay.classList.add('active');
        setTimeout(() => {
            this.showScreen(screenName);
            if (callback) callback();
            setTimeout(() => {
                this.overlay.classList.remove('active');
            }, delay);
        }, 500);
    },

    updateScore: function(newScore) {
        const current = parseInt(this.scoreElement.innerText);
        this.animateValue(this.scoreElement, current, newScore, 500);
    },

    animateValue: function(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    },

    showPodium: function(top3, playerName) {
    const resultScreen = this.screens.result;
    
    resultScreen.classList.add('podium-active');
    
    const spotlight = document.getElementById('spotlight');
    spotlight.style.opacity = '1';
    spotlight.classList.add('spotlight-on');

    const mappings = [
        { pos: 1, selector: '.rank-1-info' },
        { pos: 2, selector: '.rank-2-info' },
        { pos: 3, selector: '.rank-3-info' }
    ];

    mappings.forEach((m, index) => {
        const container = resultScreen.querySelector(m.selector);
        const data = (top3 && top3[index]) ? top3[index] : { name: '---', score: 0 };
        
        container.querySelector('.player-name').innerText = data.name;
        container.querySelector('.player-score').innerText = `${data.score} PT`;
        
        if (data.name === playerName && playerName !== '') {
            container.closest('.podium-place').classList.add('is-me');
        }
    });

    // Trigger confetti if Rank 1
    if (top3 && top3[0] && top3[0].name === playerName && playerName !== '') {
        setTimeout(() => {
            this.triggerConfetti();
        }, 3000); // Sync with Rank 1 animation
    }

        // Show leaderboard button after delay
        setTimeout(() => {
            document.getElementById('btn-view-leaderboard').classList.remove('hidden');
            document.getElementById('btn-view-leaderboard').classList.add('fade-in');
        }, 5000);
    },

    triggerConfetti: function() {
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particles = [];
        const colors = ['#FFC300', '#FFFFFF', '#FFD700', '#800000'];

        for (let i = 0; i < 150; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                r: Math.random() * 6 + 4,
                d: Math.random() * 150,
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.random() * 10 - 10,
                tiltAngleIncremental: Math.random() * 0.07 + 0.05,
                tiltAngle: 0
            });
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p, i) => {
                ctx.beginPath();
                ctx.lineWidth = p.r;
                ctx.strokeStyle = p.color;
                ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
                ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
                ctx.stroke();
            });
            update();
        }

        function update() {
            particles.forEach((p, i) => {
                p.tiltAngle += p.tiltAngleIncremental;
                p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
                p.tilt = Math.sin(p.tiltAngle) * 15;

                if (p.y > canvas.height) {
                    particles[i] = p;
                    p.x = Math.random() * canvas.width;
                    p.y = -20;
                }
            });
        }

        let animationId;
        const animate = () => {
            draw();
            animationId = requestAnimationFrame(animate);
        };
        animate();

        setTimeout(() => {
            cancelAnimationFrame(animationId);
            ctx.clearRect(0,0, canvas.width, canvas.height);
        }, 8000);
    }
};
