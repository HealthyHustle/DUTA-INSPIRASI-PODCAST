const BerhitungGame = {
    totalQuestions: 5,
    currentIndex: 0,
    currentAnswer: 0,
    scorePerCorrect: 50,

    init: function(container, onComplete) {
        this.container = container;
        this.onComplete = onComplete;
        this.currentIndex = 0;
        this.renderQuestion();
    },

    generateQuestion: function() {
        const operators = ['+', '-', '*'];
        const op = operators[Math.floor(Math.random() * operators.length)];
        let a, b;

        if (op === '*') {
            a = Math.floor(Math.random() * 12) + 1;
            b = Math.floor(Math.random() * 12) + 1;
        } else {
            a = Math.floor(Math.random() * 50) + 1;
            b = Math.floor(Math.random() * 50) + 1;
        }

        const question = `${a} ${op} ${b}`;
        this.currentAnswer = eval(question);
        return question;
    },

    renderQuestion: function() {
        const question = this.generateQuestion();
        this.container.innerHTML = `
            <div class="game-task">
                <h2 class="math-question">${question} = ?</h2>
                <div class="input-answer-group">
                    <input type="number" id="math-answer" placeholder="..." autofocus>
                    <button class="btn-primary" id="btn-submit-math">CEK</button>
                </div>
                <p class="progress-text">Soal ${this.currentIndex + 1} / ${this.totalQuestions}</p>
            </div>
        `;

        const input = document.getElementById('math-answer');
        const btn = document.getElementById('btn-submit-math');

        const check = () => {
            const val = parseInt(input.value);
            if (isNaN(val)) return;

            if (val === this.currentAnswer) {
                this.container.classList.add('correct-flash');
                GameMain.addScore(this.scorePerCorrect);
            } else {
                this.container.classList.add('wrong-flash');
            }

            setTimeout(() => {
                this.container.classList.remove('correct-flash', 'wrong-flash');
                this.currentIndex++;
                if (this.currentIndex < this.totalQuestions) {
                    this.renderQuestion();
                } else {
                    this.onComplete();
                }
            }, 600);
        };

        btn.onclick = check;
        input.onkeyup = (e) => { if (e.key === 'Enter') check(); };
    }
};

const styleMath = document.createElement('style');
styleMath.textContent = `
    .math-question {
        font-size: 4rem;
        margin-bottom: 2rem;
        color: var(--accent-color);
        text-shadow: 0 0 10px rgba(255,195,0,0.3);
    }
    .input-answer-group {
        display: flex;
        gap: 15px;
    }
    #math-answer {
        width: 150px;
        padding: 1rem;
        font-size: 2rem;
        text-align: center;
        border-radius: 12px;
        border: 2px solid var(--accent-color);
        background: rgba(255,255,255,0.9);
        outline: none;
    }
    .progress-text {
        margin-top: 1rem;
        opacity: 0.6;
    }
`;
document.head.appendChild(styleMath);
