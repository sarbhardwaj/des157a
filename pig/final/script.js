
(function () {
    "use strict";

    console.log('reading js');

    // Using information during the game
    const gameData = {
        dice: [
            'images/dice1.png',
            'images/dice2.png',
            'images/dice3.png',
            'images/dice4.png',
            'images/dice5.png',
            'images/dice6.png'
        ],
        players: ['Player One', 'Player Two'],
        score: [0, 0],
        turnScore: [0, 0],
        roll1: 0,
        roll2: 0,
        rollSum: 0,
        index: 0,
        gameEnd: 30,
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

    const indicator1 = player1.querySelector('.turn-indicator');
    const indicator2 = player2.querySelector('.turn-indicator');

    // Using various sounds based on the actions within the game
    const rollSound = new Audio('sounds/roll.ogg');
    const scoreSound = new Audio('sounds/score.ogg');
    const loseSound = new Audio('sounds/lose.ogg');
    const resetSound = new Audio('sounds/reset.ogg');
    const winSound = new Audio('sounds/win.ogg');

    let timer;
    let currentSound;

    // Implemented to prevent multiple sounds playing at the same time
    function stopSound() {
        if (currentSound) {
            currentSound.pause();
            currentSound.currentTime = 0;
        }
    }

    function playSound(sound) {
        stopSound();

        currentSound = sound;

        sound.play().catch(function () {
            console.log('Sound could not play');
        });
    }

    // Tracking both scores as well as whose turn it is
    function showCurrentScore() {
        score1.textContent = gameData.score[0];
        score2.textContent = gameData.score[1];

        turn1.textContent = gameData.turnScore[0];
        turn2.textContent = gameData.turnScore[1];

        player1.classList.remove('active');
        player2.classList.remove('active');

        indicator1.textContent = 'YOUR TURN';
        indicator2.textContent = 'YOUR TURN';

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

    // The turn score is reset however the overall score remains
    function switchPlayer() {
        gameData.turnScore[gameData.index] = 0;

        if (gameData.index === 0) {
            gameData.index = 1;
        } else {
            gameData.index = 0;
        }

        setUpTurn();
    }

    // Determining when a player has reached 30 points
    function checkWinningCondition() {
        if (gameData.score[gameData.index] >= gameData.gameEnd) {
            gameData.gameOver = true;
            gameData.waiting = false;

            message.textContent = `${gameData.players[gameData.index]} wins with ${gameData.score[gameData.index]} points!`;

            showCurrentScore();

            player1.classList.remove('active');
            player2.classList.remove('active');

            if (gameData.index === 0) {
                player1.classList.add('winner');
                indicator1.textContent = 'WINNER!';
            } else {
                player2.classList.add('winner');
                indicator2.textContent = 'WINNER!';
            }

            rollButton.disabled = true;
            passButton.disabled = true;

            playSound(winSound);

        } else {
            showCurrentScore();

            gameData.waiting = false;

            rollButton.disabled = false;
            passButton.disabled = false;

            playSound(scoreSound);
        }
    }

    function throwDice() {
        if (gameData.gameOver || gameData.waiting) {
            return;
        }

        gameData.roll1 = Math.floor(Math.random() * 6) + 1;
        gameData.roll2 = Math.floor(Math.random() * 6) + 1;

        gameData.rollSum = gameData.roll1 + gameData.roll2;

        // Preventing a player from rolling during the animation
        gameData.waiting = true;

        rollButton.disabled = true;
        passButton.disabled = true;

        message.textContent = 'Rolling the dice...';

        die1.classList.add('rolling');
        die2.classList.add('rolling');

        playSound(rollSound);

        timer = setTimeout(showRoll, 500);
    }

    // Displaying the true outcome when the dice stop animating
    function showRoll() {
        die1.classList.remove('rolling');
        die2.classList.remove('rolling');

        die1.src = gameData.dice[gameData.roll1 - 1];
        die2.src = gameData.dice[gameData.roll2 - 1];

        die1.alt = `Die showing ${gameData.roll1}`;
        die2.alt = `Die showing ${gameData.roll2}`;

        // If two ones are rolled, the score is reset completely
        if (gameData.rollSum === 2) {
            gameData.score[gameData.index] = 0;
            gameData.turnScore[gameData.index] = 0;

            message.textContent = 'Snake eyes! Your total score is back to zero.';

            showCurrentScore();

            playSound(resetSound);

            timer = setTimeout(switchPlayer, 1500);

        } else if (gameData.roll1 === 1 || gameData.roll2 === 1) {
            message.textContent = 'You rolled a one! No points added. Switching players.';

            playSound(loseSound);

            timer = setTimeout(switchPlayer, 1200);

        } else {
            gameData.score[gameData.index] =
                gameData.score[gameData.index] + gameData.rollSum;

            gameData.turnScore[gameData.index] =
                gameData.turnScore[gameData.index] + gameData.rollSum;

            message.textContent = `You rolled ${gameData.rollSum}! Roll again or pass.`;

            checkWinningCondition();
        }
    }

    function passTurn() {
        if (gameData.gameOver || gameData.waiting) {
            return;
        }

        stopSound();

        switchPlayer();
    }

    // Return to the original state
    function newGame() {
        clearTimeout(timer);

        stopSound();

        gameData.score[0] = 0;
        gameData.score[1] = 0;

        gameData.turnScore[0] = 0;
        gameData.turnScore[1] = 0;

        gameData.roll1 = 0;
        gameData.roll2 = 0;
        gameData.rollSum = 0;

        gameData.index = Math.round(Math.random());

        gameData.gameOver = false;
        gameData.waiting = false;

        die1.src = gameData.dice[0];
        die2.src = gameData.dice[0];

        die1.alt = 'Die showing 1';
        die2.alt = 'Die showing 1';

        die1.classList.remove('rolling');
        die2.classList.remove('rolling');

        player1.classList.remove('winner');
        player2.classList.remove('winner');

        setUpTurn();
    }

    rollButton.addEventListener('click', throwDice);
    passButton.addEventListener('click', passTurn);
    newGameButton.addEventListener('click', newGame);

    newGame();

})();
