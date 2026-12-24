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
        resultEl.textContent = "Do you want to pick a new Card?";
    } else if (sum === 21) {
        resultEl.textContent = "You've got a Blackjack!";
    } else {
        resultEl.textContent = "You're out of the game!";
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
