const TebakGambarGame = {
    questions: [
        {
            image: 'img/mikrofon.jpg',
            options: ['Microphone', 'Speaker', 'Headphone', 'Kamera'],
            answer: 0
        },
        {
            image: 'img/inspirasi.png',
            options: ['Matahari', 'Bunga', 'Inspirasi', 'Madu'],
            answer: 2
        },
        {
            image: 'img/studio podcast.png',
            options: ['Ruang Tamu', 'Studio Podcast', 'Kantor', 'Perpustakaan'],
            answer: 1
        }
    ],
    currentIndex: 0,
    scorePerCorrect: 100,

    init: function (container, onComplete) {
        this.container = container;
        this.onComplete = onComplete;
        this.currentIndex = 0;
        this.renderQuestion();
    },

    renderQuestion: function () {
        const q = this.questions[this.currentIndex];
        this.container.innerHTML = `
            <div class="game-task">
                <div class="image-wrapper">
                    <img src="${q.image}" class="guess-image" id="guess-img">
                    <div class="image-blur-reveal"></div>
                </div>
                <h3>Tebak Gambar Tersebut!</h3>
                <div class="options-grid">
                    ${q.options.map((opt, i) => `<button class="btn-option" onclick="TebakGambarGame.checkAnswer(${i})">${opt}</button>`).join('')}
                </div>
            </div>
        `;
    },

    checkAnswer: function (index) {
        const q = this.questions[this.currentIndex];
        const buttons = this.container.querySelectorAll('.btn-option');

        if (index === q.answer) {
            buttons[index].classList.add('correct');
            GameMain.addScore(this.scorePerCorrect);
        } else {
            buttons[index].classList.add('wrong');
            buttons[q.answer].classList.add('correct');
        }

        setTimeout(() => {
            this.currentIndex++;
            if (this.currentIndex < this.questions.length) {
                this.renderQuestion();
            } else {
                this.onComplete();
            }
        }, 1000);
    }
};

// Add styles for this game specifically
const style = document.createElement('style');
style.textContent = `
    .image-wrapper {
        position: relative;
        width: 100%;
        max-width: 400px;
        height: 250px;
        border-radius: 20px;
        overflow: hidden;
        margin-bottom: 1.5rem;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
    .guess-image {
        width: 100%;
        height: 100%;
        object-fit: crop;
    }
    .options-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        width: 100%;
        margin-top: 1rem;
    }
    .btn-option {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid var(--glass-border);
        color: white;
        padding: 1rem;
        border-radius: 12px;
        cursor: pointer;
        font-size: 1.1rem;
        transition: all 0.3s;
    }
    .btn-option:hover {
        background: rgba(255, 255, 255, 0.2);
    }
    .btn-option.correct {
        background: #28a745 !important;
        border-color: #28a745;
    }
    .btn-option.wrong {
        background: #dc3545 !important;
        border-color: #dc3545;
    }
`;
document.head.appendChild(style);
