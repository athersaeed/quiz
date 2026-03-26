let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progress = document.getElementById('progress');
const questionCountText = document.getElementById('question-count');
const quizArea = document.getElementById('quiz-area');
const resultArea = document.getElementById('result-area');
const scoreSpan = document.getElementById('score');
const totalSpan = document.getElementById('total');
const percentageSpan = document.getElementById('score-percentage');
const restartBtn = document.getElementById('restart-btn');
const nextBtn = document.getElementById('next-btn');
const scoreCircle = document.querySelector('.score-circle');
const quizHeader = document.getElementById('quiz-header');

function loadQuestion() {
    const q = quizData[currentQuestionIndex];
    questionText.textContent = q.question;
    optionsContainer.innerHTML = '';
    nextBtn.classList.add('hidden');

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt;
        btn.addEventListener('click', () => selectOption(index, btn));
        optionsContainer.appendChild(btn);
    });

    updateProgress();
}

function selectOption(selectedIndex, btnElement) {
    const q = quizData[currentQuestionIndex];
    const isCorrect = selectedIndex === q.correct;

    const allButtons = optionsContainer.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        btnElement.classList.add('correct');
        const icon = document.createElement('span');
        icon.innerHTML = '&#10003;';
        icon.style.fontWeight = 'bold';
        btnElement.appendChild(icon);
        score++;
    } else {
        btnElement.classList.add('incorrect');
        const icon = document.createElement('span');
        icon.innerHTML = '&#10007;';
        btnElement.appendChild(icon);
        
        // Highlight correct answer
        allButtons[q.correct].classList.add('correct');
        const correctIcon = document.createElement('span');
        correctIcon.innerHTML = '&#10003;';
        correctIcon.style.fontWeight = 'bold';
        allButtons[q.correct].appendChild(correctIcon);
    }

    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
    } else {
        nextBtn.innerHTML = 'Next Question &rarr;';
    }
    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function updateProgress() {
    const total = quizData.length;
    const current = currentQuestionIndex + 1;
    const percent = ((currentQuestionIndex) / total) * 100; // Shows progress of *completed* questions
    progress.style.width = `${percent}%`;
    questionCountText.textContent = `Question ${current} of ${total}`;
}

function showResults() {
    quizArea.classList.add('hidden');
    quizHeader.classList.add('hidden');
    resultArea.classList.remove('hidden');

    const total = quizData.length;
    scoreSpan.textContent = score;
    totalSpan.textContent = total;
    
    // Fill progress bar fully
    progress.style.width = `100%`;

    const percentage = Math.round((score / total) * 100);
    percentageSpan.textContent = `${percentage}%`;
    
    // Subtle animation for ring
    setTimeout(() => {
        scoreCircle.style.background = `conic-gradient(var(--primary) ${percentage}%, rgba(255,255,255,0.05) ${percentage}%)`;
    }, 100);
}

restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    quizArea.classList.remove('hidden');
    quizHeader.classList.remove('hidden');
    resultArea.classList.add('hidden');
    scoreCircle.style.background = `conic-gradient(var(--primary) 0%, rgba(255,255,255,0.05) 0%)`;
    loadQuestion();
});

// Initialize
loadQuestion();
