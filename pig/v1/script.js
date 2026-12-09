
(function () {
    "use strict";

    console.log('reading js');

    const gameData = {
        dice: ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'],
        players: ['Player One', 'Player Two'],
        score: [0, 0],
        roll1: 0,
        roll2: 0,
        rollSum: 0,
        index: 0,
        gameEnd: 29,
        gameOver: false,
        waiting: false
    };

    const die1 = document.querySelector('#die1');
    const die2 = document.querySelector('#die2');

    const rollButton = document.querySelector('#roll');
    const passButton = document.querySelector('#pass');
    const newGameButton = document.querySelector('#new-game');

    const message = document.querySelector('#game-message');

    const player1 = document.querySelector('#player1');
    const player2 = document.querySelector('#player2');

    const score1 = document.querySelector('#score1');
    const score2 = document.querySelector('#score2');

    const turn1 = document.querySelector('#turn1');
    const turn2 = document.querySelector('#turn2');

    function showCurrentScore() {
        score1.textContent = gameData.score[0];
        score2.textContent = gameData.score[1];

        turn1.textContent = '0';
        turn2.textContent = '0';

        player1.classList.remove('active');
        player2.classList.remove('active');

        if (!gameData.gameOver) {
            if (gameData.index === 0) {
                player1.classList.add('active');
            } else {
                player2.classList.add('active');
            }
        }
    }

    function setUpTurn() {
        gameData.waiting = false;

        message.textContent = `${gameData.players[gameData.index]}, roll the dice!`;

        rollButton.disabled = false;
        passButton.disabled = false;

        showCurrentScore();
    }

    function switchPlayer() {
        if (gameData.index === 0) {
            gameData.index = 1;
        } else {
            gameData.index = 0;
        }

        setUpTurn();
    }

    function checkWinningCondition() {
        if (gameData.score[gameData.index] > gameData.gameEnd) {
            gameData.gameOver = true;

            message.textContent = `${gameData.players[gameData.index]} wins with ${gameData.score[gameData.index]} points!`;

            player1.classList.remove('active');
            player2.classList.remove('active');

            if (gameData.index === 0) {
                player1.classList.add('winner');
            } else {
                player2.classList.add('winner');
            }

            rollButton.disabled = true;
            passButton.disabled = true;

        } else {
            showCurrentScore();
        }
    }

    function throwDice() {
        if (gameData.gameOver || gameData.waiting) {
            return;
        }

        gameData.roll1 = Math.floor(Math.random() * 6) + 1;
        gameData.roll2 = Math.floor(Math.random() * 6) + 1;

        gameData.rollSum = gameData.roll1 + gameData.roll2;

        die1.textContent = gameData.dice[gameData.roll1 - 1];
        die2.textContent = gameData.dice[gameData.roll2 - 1];

        die1.classList.remove('rolling');
        die2.classList.remove('rolling');

        void die1.offsetWidth;
        void die2.offsetWidth;

        die1.classList.add('rolling');
        die2.classList.add('rolling');

        if (gameData.rollSum === 2) {
            gameData.score[gameData.index] = 0;

            message.textContent = 'Snake eyes! Your total score is back to zero.';

            showCurrentScore();

            gameData.waiting = true;
            rollButton.disabled = true;
            passButton.disabled = true;

            setTimeout(switchPlayer, 1200);

        } else if (gameData.roll1 === 1 || gameData.roll2 === 1) {
            message.textContent = 'You rolled a one! Switching players.';

            gameData.waiting = true;
            rollButton.disabled = true;
            passButton.disabled = true;

            setTimeout(switchPlayer, 1200);

        } else {
            gameData.score[gameData.index] =
                gameData.score[gameData.index] + gameData.rollSum;

            message.textContent = `You rolled ${gameData.rollSum}! Roll again or pass.`;

            checkWinningCondition();
        }
    }

    function passTurn() {
        if (gameData.gameOver || gameData.waiting) {
            return;
        }

        switchPlayer();
    }

    function newGame() {
        gameData.score[0] = 0;
        gameData.score[1] = 0;

        gameData.roll1 = 0;
        gameData.roll2 = 0;
        gameData.rollSum = 0;

        gameData.index = Math.round(Math.random());

        gameData.gameOver = false;
        gameData.waiting = false;

        die1.textContent = '⚀';
        die2.textContent = '⚀';

        player1.classList.remove('winner');
        player2.classList.remove('winner');

        setUpTurn();
    }

    rollButton.addEventListener('click', throwDice);
    passButton.addEventListener('click', passTurn);
    newGameButton.addEventListener('click', newGame);

    newGame();

})();
