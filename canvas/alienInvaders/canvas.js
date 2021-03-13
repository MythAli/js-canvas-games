//SELECTING CANVAS:
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");

//DECLARING STARTING CONDITIONS:
canvas.width = (2 * window.innerWidth) / 5;
canvas.height = (21 * window.innerHeight) / 25;

//DECLARING VARIABLES:

/* Assigning images */
const shipImageOne = new Image();
shipImageOne.src = "shipImageOne.png";
const shipImageTwo = new Image();
shipImageTwo.src = "shipImageTwo.png";
const enemyShipImage = new Image();
enemyShipImage.src = "enemyShipImage.png";
const spaceImage = new Image();
spaceImage.src = 'spaceImage.png'

/* */
let player;
let branch;
let health;
let gameFrame = 0;
let mouse = {
  x: null,
  y: null,
};
let spaceAboveCanvas = document.getElementById("top-side").offsetHeight;
let spaceleftCanvas = document.getElementById("left-side").offsetWidth;
let spaceRightCanvas = document.getElementById("right-side").offsetWidth;
let enemyShipsArray = [];
let playerLaserArray = [];
let playerShotLaserArray = [];
let firedEnemyLaserArray = [];
let shotLaser;
let backgroundArray = [];
let frameCount = 4;
let frameYCount = 0;
let scoreValue = 0;
let enemyStartPosition = 1;
let enemyLaserSpeed = 3;


/* Selecting elements */
/* Selecting elements */


//DECLARING FUNCTIONS:

/* Reset function */
/* Reset function */

/* Functions for buttons */
/* Functions for buttons */

//DECLARING CANVAS EVENT LISTENERS:
window.addEventListener("resize", function () {
    init();
  });

window.addEventListener("mousemove", function (event) {
  mouse.x = event.x - spaceleftCanvas;
  mouse.y = event.y - spaceAboveCanvas;
});

window.addEventListener("mousedown", function (event) {
 
  if (MouseEvent && event.button == 0) {
    shotLaser = playerLaserArray.splice(0,1);
    playerShotLaserArray.push(shotLaser);
    for (let i = 0; i < playerShotLaserArray.length; i++) {
    playerShotLaserArray[i][0].dy = 7;
    }
  }
});

window.addEventListener("keydown", function(event) {
  if (event.key = ' ') {
    cancelAnimationFrame(animationId);
  }
})

  

//DECLARING BUTTONS' EVENT LISTENERS:

//STAYTING INITIAL SETTINGS FUNCTION:
function init() {
    return;
}

//DECLARING CLASSES:

/* Ship class */
class Ship {
  constructor() {
    this.x = canvas.width/2
    this.y = 11 * canvas.height / 12
    this.radius = 20;
    this.ship = shipImageOne;
  }

  draw() {
    // c.beginPath();
    // c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    // c.fillStyle = "white"
    // c.fill();
    c.drawImage(this.ship, this.x -  1.5 * this.radius, this.y - 1.5 * this.radius, this.radius * 3, (this.radius * 549) / 137)
  }

  update() {
    if (mouse.x < canvas.width - this.radius && mouse.x > 0 + this.radius) {
      this.x = mouse.x;
    }
  }
}

/* Calling ship class */
player = new Ship();


/* Player lasers class */
class PlayerLaser {
  constructor() {
    this.radius = 4;
    this.x = player.x;
    this.y = player.y - player.radius - this.radius;
    this.dy = 0;
  }

  draw() {
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.fillStyle = "blue"
    c.fill();
  }

  update() {
    if (this.y == player.y - player.radius - this.radius) {
    this.x = mouse.x;
    }
    this.y -= this.dy;
  }
}


function updatePlayerLaser() {
  playerLaserArray = [];                                                  
  for (i = 0; i < 2; i++) {
    playerLaserArray.push(new PlayerLaser());
  }
}


/* Branch class */
class Branch {
  constructor(dx) {
    this.branchX = canvas.width / 4;
    this.branchY = - canvas.height / 2;
    this.spaceBetweenShips = 55;
    this.dx = dx;
    this.dy = 1;
  }
  
  draw() {
    c.beginPath();
    c.arc(this.branchX, this.branchY, 0, 0, Math.PI * 2, false);
  }

  update() {
    if (this.branchX + 4 * this.spaceBetweenShips > canvas.width) {
      this.dx = -this.dx;
    }
    if (this.branchX < 0) {
      this.dx = -this.dx;
    }
    if (this.branchY > canvas.height / 6) {
      this.dy = 0;
    }
    this.branchX += this.dx;
    this.branchY += this.dy;
  }
}

/* Calling branch class */
branch = new Branch(enemyStartPosition);

/* Enemy ships class */
class EnemyShip {
  constructor(x,y,xNumber,yNumber) {
    this.x = x;
    this.y = y;
    this.radius = 5;
    this.xNumber = xNumber;
    this.yNumber = yNumber
  }

  draw() {
    // c.beginPath();
    // c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    // c.fillStyle = "white"
    // c.fill();
    c.drawImage(enemyShipImage, 0 , 250, 250, -250, this.x - 5 * this.radius, this.y - 5 * this.radius, 10*this.radius, 10*this.radius)
  }
}

/* Enemy lasers class */
class FiredEnemyLasers {
  constructor(x,y,xNumber,yNumber) {
    this.radius = 2.5;
    this.x = x;
    this.y = y;
    this.dy = 0;
    this.xNumber = xNumber;
    this.yNumber = yNumber;
    this.shot = false;
  }

  draw() {
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.fillStyle = "yellow";
    c.fill();
  }

  update() {
    this.y += this.dy;

  }
}

/* Player health class */
class Health {
  constructor() {
    this.x = canvas.width / 4;
    this.y = canvas.height;
    this.width = canvas.width / 6 + 5;
    this.height = - canvas.height / 50;
  }

  draw() {
    c.font = "2rem 'Akaya Telivigala', cursive";
    c.fillStyle = "blue"
    c.fillText(`Health > `, canvas.width / 24, canvas.height);
    c.beginPath();
    c.rect(this.x, this.y, this.width, this.height)
    c.fillStyle = "blue";
    c.fill();
  }
}

health = new Health();

/* Calling enemy ships class */
function callEnemyShips() {
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      enemyShipsArray.push(new EnemyShip(i * branch.spaceBetweenShips + branch.branchX, j * branch.spaceBetweenShips + branch.branchY, i , j));
    }
  }
}
callEnemyShips();

/* Enemy ships class update function */
function updateEnemyShips() {
  for (let k = 0; k < enemyShipsArray.length; k++) {
    for (let i = 0; i < 5; i++) { 
      for (let j = 0; j < 5; j++) {
        if (enemyShipsArray[k].xNumber == i && enemyShipsArray[k].yNumber == j) {
          enemyShipsArray[k].x = i * branch.spaceBetweenShips + branch.branchX;
          enemyShipsArray[k].y = j * branch.spaceBetweenShips + branch.branchY;
        };
      };
    };
  };
};

/* Calling enemy fired lasers */
function callEnemyFiredLasers() {
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      firedEnemyLaserArray.push(new FiredEnemyLasers(i * branch.spaceBetweenShips + branch.branchX, j * branch.spaceBetweenShips + branch.branchY, i , j))
    }
  }
}
callEnemyFiredLasers();

function updateFiredLaser() {
  for (let k = 0; k < firedEnemyLaserArray.length; k++) {
    for (let i = 0; i < 5; i++) { 
      for (let j = 0; j < 5; j++) {
        if (firedEnemyLaserArray[k].xNumber == i && firedEnemyLaserArray[k].yNumber == j) {
          if(!firedEnemyLaserArray[k].shot) {
            firedEnemyLaserArray[k].x = i * branch.spaceBetweenShips + branch.branchX;
            firedEnemyLaserArray[k].y = j * branch.spaceBetweenShips + branch.branchY + 20;
          }
        };
      };
    };
  };
};

/* Background space class */
class Space {
  constructor(frame,frameY) {
    this.x = 0;
    this.width = canvas.width;
    this.height = canvas.height;
    this.spriteWidth = 1024;
    this.spriteHeight = 1024;
    this.dy = 1;
    this.frame = frame;
    this.frameY = frameY;
    this.y = - this.frameY * this.height;
  };

  draw() {
    c.drawImage(spaceImage, 0, this.frame * this.spriteHeight, this.spriteWidth, - this.spriteHeight, this.x, this.y, this.width, this.height);
  };

  update() {
    this.y += this.dy;
  };
};

for (let i = 0; i < 4; i++) {
  backgroundArray.push(new Space(frameCount,frameYCount))
    frameCount--;
    frameYCount++;
};
frameCount = 4;
frameYCount = 3;

// SHOOTING INTERVAL:
let test;
function fireEnemyLaser() {
  test = Math.floor(Math.random() * 25);
  if (firedEnemyLaserArray[test]) {
    if (firedEnemyLaserArray[test].shot === false) {
      firedEnemyLaserArray[test].shot = true;
      firedEnemyLaserArray[test].dy = enemyLaserSpeed;
    }
  }
}
let enemyLaserInterval;
enemyLaserInterval = setInterval('fireEnemyLaser()', 100);

//CALLING THE ANIMATION FUNCTION:
let animationId;
function animate() {
  animationId = requestAnimationFrame(animate);
  gameFrame++;

  /* Draw background */
  for (let i = 0; i < backgroundArray.length; i++) {
    backgroundArray[i].draw();
    backgroundArray[i].update();
  };
 
  if (backgroundArray[0].y > canvas.height) {
    backgroundArray.splice(0,1);
  };

  if (backgroundArray.length < 4) {
    if(frameCount == 0) frameCount = 4;
    backgroundArray.push(new Space(frameCount,frameYCount));
    frameCount--;
  };

  /* Health */
  health.draw();
  if (health.width === 0) {
    cancelAnimationFrame(animationId);
  };

  /* Score */
  c.font = "2rem 'Akaya Telivigala', cursive";
  c.fillStyle = "blue"
  c.fillText(`Score : ${scoreValue}`, canvas.width / 24, canvas.height / 24);

  /* Draw ship */
  if (scoreValue == 25) {
    player.ship = shipImageTwo;
  }
  player.draw();
  player.update();

  /* Draw enemy ships */
  if (enemyShipsArray.length == 0) {
    if (enemyStartPosition === -1) {
      enemyStartPosition = 0;
    }
    else if (enemyStartPosition === 0) {
      enemyStartPosition = 1;
    } 
    else if (enemyStartPosition === 1) {
      enemyStartPosition = -1;
    }
    enemyLaserSpeed++;
    branch = new Branch(enemyStartPosition);
    callEnemyShips();
    callEnemyFiredLasers();
  }
  branch.update();
  updateEnemyShips();
  for (let i = 0 ; i < enemyShipsArray.length; i++) {
    enemyShipsArray[i].draw();
  }

  /* Draw fired lasers */
  updateFiredLaser();
  for (let i = 0 ; i < firedEnemyLaserArray.length; i++) {
    if (firedEnemyLaserArray[i].y > canvas.height) {
      firedEnemyLaserArray[i].shot = false; 
    }
    firedEnemyLaserArray[i].draw();
    firedEnemyLaserArray[i].update();
    if (Math.abs(firedEnemyLaserArray[i].x - player.x) < player.radius && Math.abs(firedEnemyLaserArray[i].y - player.y) < player.radius) {
      firedEnemyLaserArray[i].shot = false;
      health.width -= canvas.width / 72;
      if (health.width <= 0) {
        health.width = 0;
      }
    }
  }
  if (firedEnemyLaserArray.length <= 0) {
    clearInterval(enemyLaserInterval);
  }

  /* Draw player lasers */
  updatePlayerLaser();
  playerLaserArray[0].draw();
  playerLaserArray[0].update();
  if (playerShotLaserArray.length > 0) {
    for (let i = 0; i < playerShotLaserArray.length; i++) {
      playerShotLaserArray[i][0].draw();
      playerShotLaserArray[i][0].update();
      for (let j = 0; j < enemyShipsArray.length; j++) {
        if(playerShotLaserArray[i][0] && enemyShipsArray[j]) {
          if (Math.abs(playerShotLaserArray[i][0].x - enemyShipsArray[j].x) < 1.5 * enemyShipsArray[j].radius && Math.abs(playerShotLaserArray[i][0].y - enemyShipsArray[j].y) < 1.5 * enemyShipsArray[j].radius) {
            enemyShipsArray.splice(j,1);
            playerShotLaserArray.splice(i,1);
            if (firedEnemyLaserArray[j]) {
              firedEnemyLaserArray.splice(j,1)
            }
            scoreValue++;
          }
        }
      }
    }
    if(playerShotLaserArray[0][0]) {
      if (playerShotLaserArray[0][0].y < 0) {
        playerShotLaserArray.splice(0,1)
      }
    }
  }

}

animate();
