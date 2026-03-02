const board = document.getElementById('board');
const restartButton = document.getElementById('restart');
const winMessage = document.getElementById('win-message');
const movesCounter = document.getElementById('moves-counter'); // Nova referência

const cardValues = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
let gameCards = [];

// Variáveis de Estado
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchesFound = 0;
let moves = 0; // Nova variável para o contador de movimentos
const totalPairs = cardValues.length;

function initializeGame() {
    gameCards = [...cardValues, ...cardValues];
    shuffleArray(gameCards);
    matchesFound = 0;
    resetBoard();
    createBoard();
    winMessage.classList.add('hidden');
    moves = 0; // Reseta o contador de movimentos
    movesCounter.textContent = `Movimentos: ${moves}`; // Atualiza o texto do contador
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function createBoard() {
    board.innerHTML = '';
    gameCards.forEach(value => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = value;

        const frontFace = document.createElement('div');
        frontFace.classList.add('front-face');
        frontFace.textContent = value;

        const backFace = document.createElement('div');
        backFace.classList.add('back-face');
        // backFace.innerHTML = '<i class="fas fa-question"></i>';

        card.appendChild(frontFace);
        card.appendChild(backFace);

        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flipped');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    lockBoard = true;
    moves++; // Incrementa o contador de movimentos após a segunda carta ser virada
    movesCounter.textContent = `Movimentos: ${moves}`; // Atualiza o texto do contador

    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.value === secondCard.dataset.value;

    if (isMatch) {
        disableCards();
        matchesFound++;
        if (matchesFound === totalPairs) {
            winMessage.classList.remove('hidden');
        }
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    resetBoard();
}

function unflipCards() {
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

restartButton.addEventListener('click', initializeGame);

initializeGame();