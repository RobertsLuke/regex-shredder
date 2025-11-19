// Global state  
let decks = DECKS_DATA;
let currentDeck = "dfa-nfa";
let currentCard = 0;
let deck = [];
let wrongCards = [];
let isReviewMode = false;

// DOM elements
const card = document.getElementById('flashcard');
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const wrongCountEl = document.getElementById('wrongCount');
const deckNameEl = document.getElementById('deckName');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const flipBtn = document.getElementById('flip');
const shuffleBtn = document.getElementById('shuffle');
const resetBtn = document.getElementById('reset');
const wrongBtn = document.getElementById('wrong');
const correctBtn = document.getElementById('correct');
const reviewWrongBtn = document.getElementById('reviewWrong');
const deckSwitcher = document.getElementById('deckSwitcher');

// Helper function to escape HTML for text content
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
}

function initDeckSwitcher() {
    deckSwitcher.innerHTML = '';
    Object.keys(decks).forEach(deckKey => {
        const btn = document.createElement('button');
        btn.className = 'deck-btn';
        btn.textContent = decks[deckKey].name;
        btn.onclick = () => switchDeck(deckKey);
        if (deckKey === currentDeck) {
            btn.classList.add('active');
        }
        deckSwitcher.appendChild(btn);
    });
}

function switchDeck(deckKey) {
    currentDeck = deckKey;
    deck = [...decks[deckKey].cards];
    currentCard = 0;
    wrongCards = [];
    isReviewMode = false;
    
    document.querySelectorAll('.deck-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === decks[deckKey].name) {
            btn.classList.add('active');
        }
    });
    
    deckNameEl.textContent = decks[deckKey].name;
    loadCard();
}

function loadCard() {
    const current = deck[currentCard];
    
    // Handle question - check if there's an SVG diagram for question
    if (current.svg && current.diagram === 'question') {
        questionEl.innerHTML = `<div class="text-content">${escapeHtml(current.question)}</div><div class="svg-container">${current.svg}</div>`;
    } else {
        questionEl.textContent = current.question;
    }
    
    // Handle answer - check if there's an SVG diagram for answer
    if (current.svg && current.diagram === 'answer') {
        answerEl.innerHTML = `<div class="text-content">${escapeHtml(current.answer)}</div><div class="svg-container">${current.svg}</div>`;
    } else {
        answerEl.textContent = current.answer;
    }
    
    currentEl.textContent = currentCard + 1;
    totalEl.textContent = deck.length;
    wrongCountEl.textContent = wrongCards.length;
    card.classList.remove('flipped');
    
    reviewWrongBtn.disabled = wrongCards.length === 0 || isReviewMode;
}

function flipCard() {
    card.classList.toggle('flipped');
}

function nextCard() {
    if (currentCard < deck.length - 1) {
        currentCard++;
        loadCard();
    }
}

function prevCard() {
    if (currentCard > 0) {
        currentCard--;
        loadCard();
    }
}

function markWrong() {
    const current = deck[currentCard];
    
    if (!wrongCards.find(card => card.question === current.question)) {
        wrongCards.push({...current});
        wrongCountEl.textContent = wrongCards.length;
        reviewWrongBtn.disabled = false;
    }
    
    if (currentCard < deck.length - 1) {
        nextCard();
    }
}

function markCorrect() {
    const current = deck[currentCard];
    
    wrongCards = wrongCards.filter(card => card.question !== current.question);
    wrongCountEl.textContent = wrongCards.length;
    
    if (wrongCards.length === 0) {
        reviewWrongBtn.disabled = true;
    }
    
    if (currentCard < deck.length - 1) {
        nextCard();
    }
}

function shuffleDeck() {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    currentCard = 0;
    loadCard();
}

function reviewWrongCards() {
    if (wrongCards.length === 0) return;
    
    isReviewMode = true;
    deck = [...wrongCards];
    currentCard = 0;
    loadCard();
    
    reviewWrongBtn.textContent = "EXIT REVIEW";
    reviewWrongBtn.onclick = exitReview;
}

function exitReview() {
    isReviewMode = false;
    deck = [...decks[currentDeck].cards];
    currentCard = 0;
    loadCard();
    
    reviewWrongBtn.textContent = "REVIEW MISSED";
    reviewWrongBtn.onclick = reviewWrongCards;
}

function resetDeck() {
    deck = [...decks[currentDeck].cards];
    wrongCards = [];
    currentCard = 0;
    isReviewMode = false;
    wrongCountEl.textContent = 0;
    reviewWrongBtn.disabled = true;
    reviewWrongBtn.textContent = "REVIEW MISSED";
    reviewWrongBtn.onclick = reviewWrongCards;
    loadCard();
}

// Event listeners
card.addEventListener('click', (e) => {
    if (!e.target.classList.contains('grade-btn')) {
        flipCard();
    }
});
flipBtn.addEventListener('click', flipCard);
nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);
shuffleBtn.addEventListener('click', shuffleDeck);
resetBtn.addEventListener('click', resetDeck);
wrongBtn.addEventListener('click', markWrong);
correctBtn.addEventListener('click', markCorrect);
reviewWrongBtn.addEventListener('click', reviewWrongCards);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'd') nextCard();
    if (e.key === 'ArrowLeft' || e.key === 'a') prevCard();
    if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flipCard();
    }
    if (e.key === 's') shuffleDeck();
    if (e.key === 'r') resetDeck();
    if (e.key === 'x') markWrong();
    if (e.key === 'c') markCorrect();
});

// Initialize
initDeckSwitcher();
deck = [...decks[currentDeck].cards];
deckNameEl.textContent = decks[currentDeck].name;
loadCard();
