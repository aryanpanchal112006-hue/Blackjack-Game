let cardEl = document.getElementById("card-el")
let sumEl = document.getElementById("sum-el")
let resultEl = document.getElementById("result-el")
let sum, firstCard, secondCard;
let cardsArray = [];

function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1;
    if (randomNumber > 10) {
        return 10;
    }
    else if (randomNumber === 1) {
        return 11;
    } else {
        return randomNumber;
    }
}


function startGame() {
    firstCard = getRandomCard();
    secondCard = getRandomCard();
    cardsArray = [firstCard, secondCard];
    sum = firstCard + secondCard;
    renderGame();
}

function renderGame() {
    cardEl.textContent = "Cards: ";
    for (let i = 0; i < cardsArray.length; i++) {
        cardEl.textContent += cardsArray[i] + " ";
    }
    sumEl.textContent = "Sum: " + sum;
    if (sum < 21) {
        resultEl.textContent = "Want to play more? Pick a new card!";
    } else if (sum === 21) {
        resultEl.textContent = "Whoo! you won, It's a Blackjack";
    } else {
        resultEl.textContent = "You Lose , Start a New Game!";
    }
}

function pickNewCard() {
    if (cardsArray.length > 0 && sum < 21) {
        let newCard = getRandomCard();
        cardsArray.push(newCard);
        sum += newCard;
        renderGame();
    }
}
