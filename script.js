// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(220, 38, 38, 0.15)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(220, 38, 38, 0.1)';
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.project-card, .skill-item, .education-item, .contact-item, .game-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Snake Game Variables
let snakeCanvas, snakeCtx;
let snake = [];
let food = {};
let direction = 'right';
let gameRunning = false;
let gameLoop;

// Initialize Snake Game
function initSnakeGame() {
    snakeCanvas = document.getElementById('snakeCanvas');
    snakeCtx = snakeCanvas.getContext('2d');
    
    // Initialize snake
    snake = [
        {x: 10, y: 10},
        {x: 9, y: 10},
        {x: 8, y: 10}
    ];
    
    // Initialize food
    generateFood();
    
    // Set initial direction
    direction = 'right';
    
    // Draw initial state
    drawSnake();
    drawFood();
}

// Generate random food position
function generateFood() {
    food = {
        x: Math.floor(Math.random() * (snakeCanvas.width / 10)),
        y: Math.floor(Math.random() * (snakeCanvas.height / 10))
    };
}

// Draw snake
function drawSnake() {
    snakeCtx.fillStyle = '#dc2626';
    snake.forEach(segment => {
        snakeCtx.fillRect(segment.x * 10, segment.y * 10, 9, 9);
    });
}

// Draw food
function drawFood() {
    snakeCtx.fillStyle = '#ffffff';
    snakeCtx.fillRect(food.x * 10, food.y * 10, 9, 9);
}

// Clear canvas
function clearCanvas() {
    snakeCtx.fillStyle = '#1a1a1a';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
}

// Move snake
function moveSnake() {
    const head = {x: snake[0].x, y: snake[0].y};
    
    switch(direction) {
        case 'up': head.y--; break;
        case 'down': head.y++; break;
        case 'left': head.x--; break;
        case 'right': head.x++; break;
    }
    
    // Check collision with walls
    if (head.x < 0 || head.x >= snakeCanvas.width / 10 || 
        head.y < 0 || head.y >= snakeCanvas.height / 10) {
        gameOver();
        return;
    }
    
    // Check collision with self
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    snake.unshift(head);
    
    // Check if food is eaten
    if (head.x === food.x && head.y === food.y) {
        generateFood();
    } else {
        snake.pop();
    }
}

// Game over
function gameOver() {
    gameRunning = false;
    clearInterval(gameLoop);
    alert('Game Over! Score: ' + (snake.length - 3));
}

// Game loop
function gameStep() {
    if (!gameRunning) return;
    
    clearCanvas();
    moveSnake();
    drawSnake();
    drawFood();
}

// Start snake game
function startSnakeGame() {
    if (!gameRunning) {
        gameRunning = true;
        gameLoop = setInterval(gameStep, 150);
    }
}

// Pause snake game
function pauseSnakeGame() {
    gameRunning = !gameRunning;
    if (gameRunning) {
        gameLoop = setInterval(gameStep, 150);
    } else {
        clearInterval(gameLoop);
    }
}

// Reset snake game
function resetSnakeGame() {
    gameRunning = false;
    clearInterval(gameLoop);
    initSnakeGame();
}

// Handle keyboard input for snake game
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;
    
    switch(e.key) {
        case 'ArrowUp':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') direction = 'right';
            break;
    }
});

// Music Player Variables
let currentSong = 0;
let isPlaying = false;
let audio = null;

const songs = [
    { title: 'Chill Vibes', artist: 'Lo-Fi Beats', url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
    { title: 'Coding Session', artist: 'Electronic', url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
    { title: 'Night Drive', artist: 'Synthwave', url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
];

// Initialize music player
function initMusicPlayer() {
    audio = new Audio();
    audio.addEventListener('ended', nextSong);
    updateMusicInfo();
}

// Play specific song
function playSong(songIndex) {
    if (typeof songIndex === 'string') {
        songIndex = parseInt(songIndex.replace('song', '')) - 1;
    }
    
    currentSong = songIndex;
    audio.src = songs[currentSong].url;
    audio.play();
    isPlaying = true;
    updateMusicInfo();
    updatePlayButton();
}

// Toggle play/pause
function togglePlay() {
    if (!audio.src) {
        playSong(0);
        return;
    }
    
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play();
        isPlaying = true;
    }
    updatePlayButton();
}

// Next song
function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    playSong(currentSong);
}

// Previous song
function previousSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    playSong(currentSong);
}

// Update music info display
function updateMusicInfo() {
    const songTitle = document.getElementById('songTitle');
    const songArtist = document.getElementById('songArtist');
    
    if (songTitle && songArtist) {
        songTitle.textContent = songs[currentSong].title;
        songArtist.textContent = songs[currentSong].artist;
    }
}

// Update play button icon
function updatePlayButton() {
    const playBtn = document.getElementById('playBtn');
    if (playBtn) {
        const icon = playBtn.querySelector('i');
        icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
    }
}

// Reset Tic Tac Toe (React component will handle this)
function resetTicTacToe() {
    // This will be handled by the React component
    window.location.reload();
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    initSnakeGame();
    initMusicPlayer();
    
    // Add loading animation
    document.body.style.opacity = '1';
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Preloader (optional)
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});
