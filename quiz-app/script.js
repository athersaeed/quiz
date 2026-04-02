// state
let currentQuestionIndex = 0;
let score = 0;
let answers = []; // track user answers: null = unanswered, index = selected option
let hintUsed = []; // track which questions had hint shown
let isReviewMode = false;

// dom refs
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
const reviewBtn = document.getElementById('review-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const hintBtn = document.getElementById('hint-btn');
const hintContainer = document.getElementById('hint-container');
const hintText = document.getElementById('hint-text');
const sectionBadge = document.getElementById('section-badge');
const scoreCircle = document.querySelector('.score-circle');
const quizHeader = document.getElementById('quiz-header');
const resultBreakdown = document.getElementById('result-breakdown');

// init answers array
function initState() {
    answers = new Array(quizData.length).fill(null);
    hintUsed = new Array(quizData.length).fill(false);
    score = 0;
    currentQuestionIndex = 0;
    isReviewMode = false;
}

initState();

function loadQuestion() {
    const q = quizData[currentQuestionIndex];
    questionText.textContent = q.question;
    optionsContainer.innerHTML = '';
    sectionBadge.textContent = q.section;

    // hide hint
    hintContainer.classList.add('hidden');
    hintText.textContent = '';

    // hint button state
    if (isReviewMode || answers[currentQuestionIndex] !== null) {
        hintBtn.classList.add('hidden');
    } else {
        hintBtn.classList.remove('hidden');
        if (hintUsed[currentQuestionIndex]) {
            hintBtn.classList.add('used');
            hintBtn.textContent = 'Hint Shown 💡';
            // show the hint if it was already used
            hintContainer.classList.remove('hidden');
            hintText.textContent = q.hint;
        } else {
            hintBtn.classList.remove('used');
            hintBtn.textContent = 'Show Hint 💡';
        }
    }

    const alreadyAnswered = answers[currentQuestionIndex] !== null;

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt;

        if (alreadyAnswered || isReviewMode) {
            btn.disabled = true;
            const selectedIdx = answers[currentQuestionIndex];

            if (index === q.correct) {
                btn.classList.add('correct');
                const icon = document.createElement('span');
                icon.classList.add('option-icon');
                icon.innerHTML = '&#10003;';
                btn.appendChild(icon);
            }

            if (selectedIdx !== null && index === selectedIdx && selectedIdx !== q.correct) {
                btn.classList.add('incorrect');
                const icon = document.createElement('span');
                icon.classList.add('option-icon');
                icon.innerHTML = '&#10007;';
                btn.appendChild(icon);
            }

            // show hint in review/answered mode
            hintContainer.classList.remove('hidden');
            hintText.textContent = q.hint;
        } else {
            btn.addEventListener('click', () => selectOption(index, btn));
        }

        optionsContainer.appendChild(btn);
    });

    // if in review mode, show badge
    if (isReviewMode) {
        const selectedIdx = answers[currentQuestionIndex];
        const existingBadge = quizArea.querySelector('.review-badge');
        if (existingBadge) existingBadge.remove();

        const badge = document.createElement('span');
        badge.classList.add('review-badge');
        if (selectedIdx === null) {
            badge.classList.add('skipped-badge');
            badge.textContent = 'Skipped';
        } else if (selectedIdx === q.correct) {
            badge.classList.add('correct-badge');
            badge.textContent = '✓ Correct';
        } else {
            badge.classList.add('incorrect-badge');
            badge.textContent = '✗ Incorrect';
        }
        questionText.parentNode.insertBefore(badge, questionText);
    }

    updateNavButtons();
    updateProgress();
}

function selectOption(selectedIndex, btnElement) {
    const q = quizData[currentQuestionIndex];
    const isCorrect = selectedIndex === q.correct;

    // record answer
    answers[currentQuestionIndex] = selectedIndex;

    const allButtons = optionsContainer.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        btnElement.classList.add('correct');
        const icon = document.createElement('span');
        icon.classList.add('option-icon');
        icon.innerHTML = '&#10003;';
        btnElement.appendChild(icon);
        score++;
    } else {
        btnElement.classList.add('incorrect');
        const icon = document.createElement('span');
        icon.classList.add('option-icon');
        icon.innerHTML = '&#10007;';
        btnElement.appendChild(icon);

        // highlight correct
        allButtons[q.correct].classList.add('correct');
        const correctIcon = document.createElement('span');
        correctIcon.classList.add('option-icon');
        correctIcon.innerHTML = '&#10003;';
        allButtons[q.correct].appendChild(correctIcon);
    }

    // show hint after answering
    hintContainer.classList.remove('hidden');
    hintText.textContent = q.hint;
    hintBtn.classList.add('hidden');

    updateNavButtons();
}

function updateNavButtons() {
    // prev button
    if (currentQuestionIndex > 0) {
        prevBtn.classList.remove('hidden');
    } else {
        prevBtn.classList.add('hidden');
    }

    // next button
    if (isReviewMode) {
        // always show in review mode
        nextBtn.classList.remove('hidden');
        if (currentQuestionIndex === quizData.length - 1) {
            nextBtn.textContent = 'Back to Results';
        } else {
            nextBtn.innerHTML = 'Next &rarr;';
        }
    } else {
        // in quiz mode, show next only after answering
        if (answers[currentQuestionIndex] !== null) {
            nextBtn.classList.remove('hidden');
            if (currentQuestionIndex === quizData.length - 1) {
                nextBtn.textContent = 'Finish Quiz ✨';
            } else {
                nextBtn.innerHTML = 'Next &rarr;';
            }
        } else {
            nextBtn.classList.add('hidden');
        }
    }
}

// hint button
hintBtn.addEventListener('click', () => {
    if (hintUsed[currentQuestionIndex]) return;

    const q = quizData[currentQuestionIndex];
    hintUsed[currentQuestionIndex] = true;
    hintContainer.classList.remove('hidden');
    hintText.textContent = q.hint;
    hintBtn.classList.add('used');
    hintBtn.textContent = 'Hint Shown 💡';
});

// next
nextBtn.addEventListener('click', () => {
    if (isReviewMode && currentQuestionIndex === quizData.length - 1) {
        // go back to results
        exitReviewMode();
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// prev
prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
});

function updateProgress() {
    const total = quizData.length;
    const current = currentQuestionIndex + 1;

    // progress based on answered questions
    const answeredCount = answers.filter(a => a !== null).length;
    const percent = (answeredCount / total) * 100;
    progress.style.width = `${percent}%`;
    questionCountText.textContent = `Question ${current} of ${total}`;
}

function showResults() {
    quizArea.classList.add('hidden');
    quizHeader.classList.add('hidden');
    resultArea.classList.remove('hidden');

    const total = quizData.length;
    // recalculate score from answers
    score = 0;
    answers.forEach((ans, i) => {
        if (ans !== null && ans === quizData[i].correct) score++;
    });

    scoreSpan.textContent = score;
    totalSpan.textContent = total;

    progress.style.width = `100%`;

    const percentage = Math.round((score / total) * 100);
    percentageSpan.textContent = `${percentage}%`;

    setTimeout(() => {
        scoreCircle.style.background = `conic-gradient(var(--primary) ${percentage}%, rgba(255,255,255,0.05) ${percentage}%)`;
    }, 100);

    // section breakdown
    buildBreakdown();
}

function buildBreakdown() {
    resultBreakdown.innerHTML = '';
    const sections = {};

    quizData.forEach((q, i) => {
        if (!sections[q.section]) {
            sections[q.section] = { total: 0, correct: 0 };
        }
        sections[q.section].total++;
        if (answers[i] !== null && answers[i] === q.correct) {
            sections[q.section].correct++;
        }
    });

    Object.keys(sections).forEach(name => {
        const s = sections[name];
        const pct = Math.round((s.correct / s.total) * 100);

        const card = document.createElement('div');
        card.classList.add('breakdown-card');
        card.innerHTML = `
            <div class="section-name">${name}</div>
            <div class="section-score">${s.correct}/${s.total} (${pct}%)</div>
            <div class="section-bar"><div class="section-bar-fill" style="width: ${pct}%"></div></div>
        `;
        resultBreakdown.appendChild(card);
    });
}

// review
reviewBtn.addEventListener('click', () => {
    isReviewMode = true;
    currentQuestionIndex = 0;
    resultArea.classList.add('hidden');
    quizArea.classList.remove('hidden');
    quizHeader.classList.remove('hidden');
    loadQuestion();
});

function exitReviewMode() {
    isReviewMode = false;
    quizArea.classList.add('hidden');
    quizHeader.classList.add('hidden');
    resultArea.classList.remove('hidden');

    // clean up review badge
    const existingBadge = quizArea.querySelector('.review-badge');
    if (existingBadge) existingBadge.remove();
}

// restart
restartBtn.addEventListener('click', () => {
    initState();
    quizArea.classList.remove('hidden');
    quizHeader.classList.remove('hidden');
    resultArea.classList.add('hidden');
    scoreCircle.style.background = `conic-gradient(var(--primary) 0%, rgba(255,255,255,0.05) 0%)`;

    // clean up review badge
    const existingBadge = quizArea.querySelector('.review-badge');
    if (existingBadge) existingBadge.remove();

    loadQuestion();
});

// Initialize
loadQuestion();
