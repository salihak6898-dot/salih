// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game Variables
let gameActive = false;
let score = 0;
let health = 3;
let level = 1;
let gameSpeed = 2 + (level - 1) * 0.5;

// Player Object
const player = {
    x: 100,
    y: 300,
    width: 30,
    height: 30,
    velocityY: 0,
    jumping: false,
    speed: 5
};

// Arrays for game objects
let buildings = [];
let obstacles = [];
let collectibles = [];
let clouds = [];

// Input Handling
const keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    if (e.key === ' ') {
        e.preventDefault();
        if (!player.jumping && player.y >= canvas.height - 100) {
            player.velocityY = -12;
            player.jumping = true;
        }
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Start Game Function
function startGame() {
    gameActive = true;
    document.getElementById('menu').classList.add('hidden');
    score = 0;
    health = 3;
    level = 1;
    buildings = [];
    obstacles = [];
    collectibles = [];
    clouds = [];
    generateInitialWorld();
    gameLoop();
}

// Generate Initial World
function generateInitialWorld() {
    // Create background clouds
    for (let i = 0; i < 5; i++) {
        clouds.push({
            x: Math.random() * canvas.width,
            y: Math.random() * 150 + 20,
            width: 60,
            height: 30,
            speed: 0.3
        });
    }

    // Create initial buildings
    for (let i = 0; i < 10; i++) {
        buildings.push({
            x: i * 200,
            y: canvas.height - 80,
            width: 150,
            height: 80
        });
    }

    // Create initial obstacles
    spawnObstacles();
    spawnCollectibles();
}

// Spawn Obstacles (vehicles, gaps, etc)
function spawnObstacles() {
    if (obstacles.length < 5) {
        obstacles.push({
            x: canvas.width,
            y: canvas.height - 90,
            width: 40,
            height: 30,
            type: Math.random() > 0.5 ? 'car' : 'gap'
        });
    }
}

// Spawn Collectibles (seeds, berries)
function spawnCollectibles() {
    if (collectibles.length < 8 && Math.random() < 0.02) {
        collectibles.push({
            x: canvas.width,
            y: Math.random() * 200 + 50,
            width: 15,
            height: 15,
            type: Math.random() > 0.7 ? 'berry' : 'seed'
        });
    }
}

// Draw Player (Bird)
function drawPlayer() {
    ctx.save();
    ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
    
    // Bird body
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Bird head
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.arc(8, -5, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(11, -7, 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Beak
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.moveTo(14, -5);
    ctx.lineTo(20, -4);
    ctx.lineTo(14, -3);
    ctx.closePath();
    ctx.fill();
    
    // Wing
    ctx.fillStyle = '#FF8C00';
    ctx.beginPath();
    ctx.ellipse(-8, 0, 12, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
}

// Draw Buildings
function drawBuildings() {
    buildings.forEach(building => {
        // Building body
        ctx.fillStyle = '#8B7355';
        ctx.fillRect(building.x, building.y, building.width, building.height);
        
        // Building border
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 2;
        ctx.strokeRect(building.x, building.y, building.width, building.height);
        
        // Windows
        ctx.fillStyle = '#FFD700';
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 2; j++) {
                ctx.fillRect(
                    building.x + 20 + i * 40,
                    building.y + 15 + j * 25,
                    15,
                    15
                );
            }
        }
    });
}

// Draw Obstacles
function drawObstacles() {
    obstacles.forEach(obstacle => {
        if (obstacle.type === 'car') {
            // Car body
            ctx.fillStyle = '#FF6B6B';
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            
            // Car windows
            ctx.fillStyle = '#87CEEB';
            ctx.fillRect(obstacle.x + 5, obstacle.y + 5, 10, 8);
            ctx.fillRect(obstacle.x + 20, obstacle.y + 5, 10, 8);
            
            // Wheels
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(obstacle.x + 8, obstacle.y + obstacle.height, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(obstacle.x + obstacle.width - 8, obstacle.y + obstacle.height, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    });
}

// Draw Collectibles
function drawCollectibles() {
    collectibles.forEach(collectible => {
        if (collectible.type === 'berry') {
            ctx.fillStyle = '#FF1493';
            ctx.beginPath();
            ctx.arc(collectible.x, collectible.y, collectible.width / 2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = '#90EE90';
            ctx.beginPath();
            ctx.ellipse(collectible.x, collectible.y, collectible.width / 2, collectible.height / 2, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    });
}

// Draw Clouds
function drawClouds() {
    clouds.forEach(cloud => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, 20, 0, Math.PI * 2);
        ctx.arc(cloud.x + 20, cloud.y - 10, 25, 0, Math.PI * 2);
        ctx.arc(cloud.x + 40, cloud.y, 20, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Draw Ground
function drawGround() {
    ctx.fillStyle = '#228B22';
    ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
}

// Update Game
function update() {
    // Player movement
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        player.x -= player.speed;
    }
    if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        player.x += player.speed;
    }

    // Gravity
    player.velocityY += 0.4;
    player.y += player.velocityY;

    // Ground collision
    if (player.y + player.height >= canvas.height - 20) {
        player.y = canvas.height - player.height - 20;
        player.velocityY = 0;
        player.jumping = false;
    }

    // Boundaries
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;

    // Move obstacles
    obstacles = obstacles.filter(obstacle => {
        obstacle.x -= gameSpeed;
        return obstacle.x + obstacle.width > 0;
    });

    // Move collectibles
    collectibles = collectibles.filter(collectible => {
        collectible.x -= gameSpeed;
        return collectible.x + collectible.width > 0;
    });

    // Move clouds
    clouds.forEach(cloud => {
        cloud.x -= cloud.speed;
        if (cloud.x + 60 < 0) {
            cloud.x = canvas.width;
        }
    });

    // Move buildings
    buildings.forEach(building => {
        building.x -= gameSpeed;
    });

    // Spawn new buildings when needed
    if (buildings[buildings.length - 1].x < canvas.width - 100) {
        buildings.push({
            x: buildings[buildings.length - 1].x + 150,
            y: canvas.height - 80,
            width: 150,
            height: 80
        });
    }

    // Check collisions with obstacles
    obstacles.forEach((obstacle, index) => {
        if (checkCollision(player, obstacle)) {
            if (obstacle.type === 'car') {
                health--;
                obstacles.splice(index, 1);
                updateStats();
                if (health <= 0) {
                    endGame();
                }
            }
        }
    });

    // Check collectibles
    collectibles.forEach((collectible, index) => {
        if (checkCollision(player, collectible)) {
            score += collectible.type === 'berry' ? 10 : 5;
            collectibles.splice(index, 1);
            updateStats();
        }
    });

    spawnObstacles();
    spawnCollectibles();

    // Level up
    if (score > 0 && score % 100 === 0) {
        level = Math.floor(score / 100) + 1;
        gameSpeed = 2 + (level - 1) * 0.5;
        updateStats();
    }
}

// Collision Detection
function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// Update Stats Display
function updateStats() {
    document.getElementById('score').textContent = score;
    document.getElementById('health').textContent = health;
    document.getElementById('level').textContent = level;
}

// End Game
function endGame() {
    gameActive = false;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalLevel').textContent = level;
    document.getElementById('gameOver').classList.add('show');
}

// Game Loop
function gameLoop() {
    // Clear canvas
    ctx.fillStyle = 'linear-gradient(to bottom, #87CEEB, #E0F6FF)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (gameActive) {
        update();
    }

    // Draw game elements
    drawClouds();
    drawBuildings();
    drawObstacles();
    drawCollectibles();
    drawGround();
    drawPlayer();

    if (gameActive) {
        requestAnimationFrame(gameLoop);
    }
}
