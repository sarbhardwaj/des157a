(function () {
    "use strict";

    console.log('reading js');

    const game = {
        players: [
            {
                name: "Player One",
                score: 0
            },
            {
                name: "Player Two",
                score: 0
            }
        ],
        currentPlayer: 0,
        turnScore: 0,
        winningScore: 30,
        gameOver: false
    };

    const dice = [
        document.querySelector('#die1'),
        document.querySelector('#die2')
    ];

    const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

    const rollButton = document.querySelector('#roll');
    const passButton = document.querySelector('#pass');
    const newGameButton = document.querySelector('#new-game');

    const message = document.querySelector('#game-message');

    const playerPanels = [
        document.querySelector('#player1'),
        document.querySelector('#player2')
    ];

    const scoreDisplays = [
        document.querySelector('#score1'),
        document.querySelector('#score2')
    ];

    const turnDisplays = [
        document.querySelector('#turn1'),
        document.querySelector('#turn2')
    ];

    function updateDisplay() {
        for (let i = 0; i < game.players.length; i++) {
            scoreDisplays[i].textContent = game.players[i].score;
            turnDisplays[i].textContent = game.currentPlayer === i ? game.turnScore : 0;

            playerPanels[i].classList.remove('active');

            if (game.currentPlayer === i && !game.gameOver) {
                playerPanels[i].classList.add('active');
            }
        }
    }

    function switchPlayer() {
        game.turnScore = 0;

        if (game.currentPlayer === 0) {
            game.currentPlayer = 1;
        } else {
            game.currentPlayer = 0;
        }

        message.textContent = `${game.players[game.currentPlayer].name}, roll the dice!`;

        updateDisplay();
    }

    function rollDice() {
        if (game.gameOver) {
            return;
        }

        const roll1 = Math.floor(Math.random() * 6) + 1;
        const roll2 = Math.floor(Math.random() * 6) + 1;

        dice[0].textContent = diceFaces[roll1 - 1];
        dice[1].textContent = diceFaces[roll2 - 1];

        for (let i = 0; i < dice.length; i++) {
            dice[i].classList.remove('rolling');
            void dice[i].offsetWidth;
            dice[i].classList.add('rolling');
        }

        if (roll1 === 1 && roll2 === 1) {
            game.players[game.currentPlayer].score = 0;

            message.textContent = 'Snake eyes! Your total score is back to zero.';

            updateDisplay();

            setTimeout(function () {
                switchPlayer();
            }, 1200);

        } else if (roll1 === 1 || roll2 === 1) {
            message.textContent = 'You rolled a one! Your turn is over.';

            game.turnScore = 0;

            updateDisplay();

            setTimeout(function () {
                switchPlayer();
            }, 1200);

        } else {
            game.turnScore += roll1 + roll2;

            message.textContent = `You rolled ${roll1 + roll2}! Roll again or hold your score.`;

            updateDisplay();
        }
    }

    function holdScore() {
        if (game.gameOver) {
            return;
        }

        game.players[game.currentPlayer].score += game.turnScore;
        game.turnScore = 0;

        updateDisplay();

        if (game.players[game.currentPlayer].score >= game.winningScore) {
            endGame();
        } else {
            switchPlayer();
        }
    }

    function endGame() {
        game.gameOver = true;

        message.textContent = `${game.players[game.currentPlayer].name} wins! Congratulations!`;

        playerPanels[game.currentPlayer].classList.remove('active');
        playerPanels[game.currentPlayer].classList.add('winner');

        rollButton.disabled = true;
        passButton.disabled = true;
    }

    function newGame() {
        game.players[0].score = 0;
        game.players[1].score = 0;

        game.currentPlayer = 0;
        game.turnScore = 0;
        game.gameOver = false;

        dice[0].textContent = '⚀';
        dice[1].textContent = '⚀';

        playerPanels[0].classList.remove('winner');
        playerPanels[1].classList.remove('winner');

        rollButton.disabled = false;
        passButton.disabled = false;

        message.textContent = 'Player One, roll the dice!';

        updateDisplay();
    }

    rollButton.addEventListener('click', rollDice);
    passButton.addEventListener('click', holdScore);
    newGameButton.addEventListener('click', newGame);

    updateDisplay();

})();