const TebakProvinsiGame = {
    questions: [
        {
            hint: 'Ibukotanya adalah Bandung',
            options: ['Jawa Tengah', 'Jawa Barat', 'Banten', 'DKI Jakarta'],
            answer: 1
        },
        {
            hint: 'Provinsi dengan julukan Serambi Mekkah',
            options: ['Sumatera Barat', 'Riau', 'Aceh', 'Lampung'],
            answer: 2
        },
        {
            hint: 'Ibukotanya adalah Denpasar',
            options: ['NTB', 'NTT', 'Bali', 'Sulawesi Selatan'],
            answer: 2
        }
    ],
    currentIndex: 0,
    scorePerCorrect: 120,

    init: function(container, onComplete) {
        this.container = container;
        this.onComplete = onComplete;
        this.currentIndex = 0;
        this.renderQuestion();
    },

    renderQuestion: function() {
        const q = this.questions[this.currentIndex];
        this.container.innerHTML = `
            <div class="game-task">
                <span class="hint-label">PETUNJUK:</span>
                <h2 class="provinsi-hint">"${q.hint}"</h2>
                <div class="options-grid">
                    ${q.options.map((opt, i) => `<button class="btn-option" onclick="TebakProvinsiGame.checkAnswer(${i})">${opt}</button>`).join('')}
                </div>
            </div>
        `;
    },

    checkAnswer: function(index) {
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

const styleProv = document.createElement('style');
styleProv.textContent = `
    .hint-label {
        font-weight: 800;
        color: var(--accent-color);
        letter-spacing: 2px;
    }
    .provinsi-hint {
        font-size: 2rem;
        font-family: 'Playfair Display', serif;
        margin-bottom: 2rem;
        text-align: center;
    }
`;
document.head.appendChild(styleProv);
