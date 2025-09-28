// Game constants
const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;
const MIN_SPEED = 50;
const SPEED_INCREMENT = 2;

// Game variables
let snake = [{ x: 10, y: 10 }];
let food = generateFood();
let direction = 'RIGHT';
let nextDirection = 'RIGHT';
let score = 0;
let gameSpeed = INITIAL_SPEED;
let gameRunning = false;
let gameLoop;

// DOM elements
const gameBoard = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');
const finalScoreDisplay = document.getElementById('final-score');
const gameOverScreen = document.getElementById('game-over');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const restartBtn = document.getElementById('restart-btn');

// Initialize the game board
function initializeGameBoard() {
    gameBoard.innerHTML = '';
    gameBoard.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`;
    gameBoard.style.gridTemplateRows = `repeat(${GRID_SIZE}, 1fr)`;
    
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.id = `cell-${i}`;
        gameBoard.appendChild(cell);
    }
}

// Generate food at random position
function generateFood() {
    let newFood;
    let overlapping;
    
    do {
        overlapping = false;
        newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };
        
        // Check if food is on snake
        for (let segment of snake) {
            if (segment.x === newFood.x && segment.y === newFood.y) {
                overlapping = true;
                break;
            }
        }
    } while (overlapping);
    
    return newFood;
}

// Draw game state
function draw() {
    // Clear the board
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.className = 'cell';
    });
    
    // Draw snake
    snake.forEach((segment, index) => {
        const cellIndex = segment.y * GRID_SIZE + segment.x;
        if (index === 0) {
            cells[cellIndex].classList.add('snake-head');
        } else {
            cells[cellIndex].classList.add('snake');
        }
    });
    
    // Draw food
    const foodIndex = food.y * GRID_SIZE + food.x;
    cells[foodIndex].classList.add('food');
}

// Move the snake
function moveSnake() {
    direction = nextDirection;
    
    const head = { ...snake[0] };
    
    switch (direction) {
        case 'UP':
            head.y -= 1;
            break;
        case 'DOWN':
            head.y += 1;
            break;
        case 'LEFT':
            head.x -= 1;
            break;
        case 'RIGHT':
            head.x += 1;
            break;
    }
    
    // Check for collision with walls
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        gameOver();
        return;
    }
    
    // Check for collision with self
    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            gameOver();
            return;
        }
    }
    
    // Add new head
    snake.unshift(head);
    
    // Check if snake ate food
    if (head.x === food.x && head.y === food.y) {
        // Increase score
        score += 10;
        scoreDisplay.textContent = score;
        
        // Generate new food
        food = generateFood();
        
        // Increase speed slightly
        if (gameSpeed > MIN_SPEED) {
            gameSpeed -= SPEED_INCREMENT;
        }
    } else {
        // Remove tail if no food was eaten
        snake.pop();
    }
    
    draw();
}

// Game over function
function gameOver() {
    clearInterval(gameLoop);
    gameRunning = false;
    finalScoreDisplay.textContent = score;
    gameOverScreen.style.display = 'block';
}

// Start the game
function startGame() {
    if (gameRunning) return;
    
    // Reset game state
    snake = [{ x: 10, y: 10 }];
    food = generateFood();
    direction = 'RIGHT';
    nextDirection = 'RIGHT';
    score = 0;
    gameSpeed = INITIAL_SPEED;
    gameRunning = true;
    
    scoreDisplay.textContent = score;
    gameOverScreen.style.display = 'none';
    
    draw();
    
    // Start game loop
    gameLoop = setInterval(() => {
        moveSnake();
    }, gameSpeed);
}

// Reset the game
function resetGame() {
    clearInterval(gameLoop);
    gameRunning = false;
    gameOverScreen.style.display = 'none';
    
    // Reset to initial state
    snake = [{ x: 10, y: 10 }];
    food = generateFood();
    direction = 'RIGHT';
    nextDirection = 'RIGHT';
    score = 0;
    gameSpeed = INITIAL_SPEED;
    
    scoreDisplay.textContent = score;
    draw();
}

// Handle keyboard input
function handleKeyPress(e) {
    if (!gameRunning) return;
    
    switch (e.key) {
        case 'ArrowUp':
            if (direction !== 'DOWN') nextDirection = 'UP';
            break;
        case 'ArrowDown':
            if (direction !== 'UP') nextDirection = 'DOWN';
            break;
        case 'ArrowLeft':
            if (direction !== 'RIGHT') nextDirection = 'LEFT';
            break;
        case 'ArrowRight':
            if (direction !== 'LEFT') nextDirection = 'RIGHT';
            break;
    }
}

// Event listeners
startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', resetGame);
restartBtn.addEventListener('click', startGame);
document.addEventListener('keydown', handleKeyPress);

// Initialize the game
initializeGameBoard();
draw();