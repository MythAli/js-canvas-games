//SELECTING CANVAS:
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");

//DECLARING STARTING CONDITIONS:
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//DECLARING VARIABLES:

//Selecting elements:
const startGameBtn = document.querySelector('.startGameBtn');
const startGameEl = document.querySelector('.startGameDiv');
const startGameScoreEl = document.querySelector('.startGameScore');

// Assigning images
const cloudImage = new Image();
cloudImage.src = "cloudImage.png";
const birdImage = new Image();
birdImage.src = "birdImage.png";
const shortTrunkImage = new Image();
shortTrunkImage.src = "shortTrunkImage.png";
const mediumTrunkImage = new Image();
mediumTrunkImage.src = "mediumTrunkImage.png";
const largeTrunkImage = new Image();
largeTrunkImage.src = "largeTrunkImage.png";
const backgroundImage = new Image();
backgroundImage.src = "backgroundImage.jpg";

/* Game frame keeper */
let gameFrame = 0;

/* Variables for player losing (animation) */
let animateFall = false;
let lost = false;
let yBoundary = 0;
let yMaxed = false;

/* Arrays */
let upperTruncksArray = [];
let lowerTruncksArray = [];
let cloudsArray = [];

/* Score variables */
let score = 0;
let scoreValue = 0;
let highScoreValue = 0;

/* Other variables */
let randomTrunkLength;
let player;
let animationId;

//DECLARING FUNCTIONS:

/* Score and high-score function */
function displayScore() {
if (scoreValue % 2 == 0 && score < scoreValue) {
  score +=2
};
c.font = "9rem 'Akaya Telivigala', cursive";
c.fillStyle = "black";
c.fillText(score/2, 7 * canvas.width / 8, canvas.height / 8);
c.font = "3rem 'Akaya Telivigala', cursive";
c.fillText(`High Score : ${highScoreValue}`, canvas.height / 12, canvas.height / 12)
};

/* Reset function */
function init() {
  lost = false;
  animateFall = false;
  yMaxed = false;
  upperTruncksArray = [];
  lowerTruncksArray = [];
  cloudsArray = [];
  randomTrunkLength = null;
  score = 0;
  scoreValue = 0;
  gameFrame = 0;
  yBoundary = 0;
  player = new Bird();
  generateTrunks();
  for (let i = 0; i < 3; i++) {
    let x = Math.random() * i * canvas.width + canvas.width;
    let y = Math.random() * i * (canvas.height - 315 / 6);
    let xTwo = Math.random() * i * canvas.width + canvas.width;
    let yTwo = Math.random() * i * (canvas.height - 315 / 6);
    let xThree = Math.random() * i * canvas.width + canvas.width;
    let yThree = Math.random() * i * (canvas.height - 315 / 6);
    cloudsArray.push(new Clouds(x, y, xTwo, yTwo, xThree, yThree));
  }

}

//DECLARING CANVAS EVENT LISTENERS:

window.addEventListener("mousedown", function (event) {
  if (!lost) {
  if (MouseEvent && event.button == 0) {
    player.dy = -3.3;
    if (player.yAngle > -1.5)
    player.yAngle -= 0.25
  }
}
});

//DECLARING BUTTONS' EVENT LISTENERS:
startGameBtn.addEventListener('click', function() {
  init();
  animate();
  startGameEl.style.display = "none";
});


//DECLARING CLASSES:

/* Bird class */
class Bird {
  constructor() {
    this.x = canvas.width / 2;
    this.y = canvas.height / 10;
    this.radius = 14 * (canvas.width / canvas.height);
    this.dy = 0;
    this.angle = 0;
    this.xAngle = 1;
    this.yAngle = 0;
    this.frame = 0;
    this.frameX = 0;
    this.frameY = 0;
    this.spriteWidth = 1390;
    this.spriteHeight = 1299;
  }

  draw() {
    // c.beginPath();
    // c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    // c.fillStyle = "red";
    // c.fill();
    c.save();
    c.translate(this.x, this.y);
    c.rotate(this.angle);
    c.drawImage(
      birdImage,
      this.frameX * this.spriteWidth,
      this.frameY * this.spriteHeight,
      this.spriteWidth,
      this.spriteHeight,
      - canvas.width / 38.4,
      - canvas.height / 18.74,
      canvas.width / 24.265,
      canvas.height / 12.4315
    );
    c.restore();
  }

  update() {
    /* Setting top and bottom boundaries for bird */
    if (this.y - this.radius < 0) {
      if (!lost) {
      this.dy = 0;
      }
    }
    if (this.y > canvas.height) {
      cancelAnimationFrame(animationId);
      startGameEl.style.display = "flex";
      startGameScoreEl.textContent = score / 2;
      if (highScoreValue < score) {
        highScoreValue = score / 2;
      }
    }
    this.dy += 0.09;
    this.y += this.dy;

    /* Setting bird angle */
    if (gameFrame % 40 == 0 && this.yAngle < 0 && !lost) {
      this.yAngle += 0.2
    }
    let theta = Math.atan2(this.yAngle, this.xAngle)
    this.angle = theta;

    /* Setting bird animation */
    if (gameFrame % 1 == 0 && !lost) {
      this.frame ++;
      if (this.frame >= 16) this.frame = 0;
      if (this.frame == 3 || this.frame == 7 || this.frame == 11 || this.frame == 15) {
        this.frameX = 0;
      } else {
        this.frameX++;
      }
      if (this.frame < 3) this.frameY = 0;
      else if (this.frame < 7) this.frameY = 1;
      else if (this.frame < 11) this.frameY = 2;
      else if (this.frane < 15) this.frameY = 3;
      else this.frameY = 0;
    }
  }
}

/* Calling bird class */
player = new Bird();

/* Trunks' class */
class Trunks {
  constructor(x, y, height, imageName) {
    this.x = x;
    this.y = y;
    this.width = canvas.width / 14;
    this.height = height;
    this.dx = 1.9;
    this.imageNameTop = null;
    this.imageNameBottom = null;
    this.imageName = imageName;
  }

  draw() {
    c.drawImage(
      this.imageName,
      this.x,
      this.y,
      this.width,
      this.height
    );
  }

  update() {
    this.x -= this.dx;
  }
}

/* Calling truncks' class */
function generateTrunks() {
  for (let i = 7; i <= 15; i += 2) {

    randomTrunkLength = (Math.trunc(Math.random() * 4) + 1);
    let height = (randomTrunkLength * canvas.height) / 6;

    if (randomTrunkLength == 1) {
        this.imageNameTop = shortTrunkImage;
        this.imageNameBottom = largeTrunkImage;
    }
    if (randomTrunkLength == 2) {
        this.imageNameTop = mediumTrunkImage;
        this.imageNameBottom = largeTrunkImage;
    }
    if (randomTrunkLength == 3) {
        this.imageNameTop = largeTrunkImage;
        this.imageNameBottom = mediumTrunkImage;
    }
    if (randomTrunkLength == 4) {
        this.imageNameTop = largeTrunkImage;
        this.imageNameBottom = shortTrunkImage;
    }

    let heightTwo = (5 * canvas.height) / 6 - height;
    upperTruncksArray.push(new Trunks((i * canvas.width) / 7, -40, height, imageNameTop));
    lowerTruncksArray.push(new Trunks((i * canvas.width) / 7, canvas.height + 40, -heightTwo, imageNameBottom));
  }
}
generateTrunks();

/* Clouds class */
class Clouds {
  constructor(x, y, xTwo, yTwo, xThree, yThree) {
    this.spriteWidth = 800;
    this.spriteHeight = 315;
    this.x = x;
    this.y = y;
    this.xTwo = xTwo;
    this.yTwo = yTwo;
    this.xThree = xThree;
    this.yThree = yThree;
    this.dx = Math.random() * 3 + 2;
  }

  draw() {
    c.drawImage(
      cloudImage,
      0,
      0,
      this.spriteWidth,
      this.spriteHeight,
      this.x,
      this.y,
      this.spriteWidth / 6,
      this.spriteHeight / 6
    );
    c.drawImage(
      cloudImage,
      0,
      this.spriteHeight,
      this.spriteWidth,
      this.spriteHeight,
      this.xTwo,
      this.yTwo,
      this.spriteWidth / 6,
      this.spriteHeight / 6
    );
    c.drawImage(
      cloudImage,
      0,
      2 * this.spriteHeight,
      this.spriteWidth,
      this.spriteHeight,
      this.xThree,
      this.yThree,
      this.spriteWidth / 6,
      this.spriteHeight / 6
    );
  }

  update() {
    this.x -= this.dx;
    this.xTwo -= 1.3 * this.dx;
    this.xThree -= 1.6 * this.dx;
  }
}

/* Calling clouds */
for (let i = 0; i < 3; i++) {
  let x = Math.random() * i * canvas.width + canvas.width;
  let y = Math.random() * i * (canvas.height - 315 / 6);
  let xTwo = Math.random() * i * canvas.width + canvas.width;
  let yTwo = Math.random() * i * (canvas.height - 315 / 6);
  let xThree = Math.random() * i * canvas.width + canvas.width;
  let yThree = Math.random() * i * (canvas.height - 315 / 6);
  cloudsArray.push(new Clouds(x, y, xTwo, yTwo, xThree, yThree));
}

//CALLING THE ANIMATION FUNCTION:
function animate() {
  animationId = requestAnimationFrame(animate);
  c.clearRect(0, 0, canvas.width, canvas.height);
  c.drawImage(backgroundImage,0,0,canvas.width,canvas.height);

  gameFrame++;

  /* Pushing new clouds */
  if (cloudsArray.length < 3) {
    let x = Math.random() * canvas.width + canvas.width;
    let y = Math.random() * (canvas.height - 315 / 6);
    let xTwo = Math.random() * canvas.width + canvas.width;
    let yTwo = Math.random() * (canvas.height - 315 / 6);
    let xThree = Math.random() * canvas.width + canvas.width;
    let yThree = Math.random() * (canvas.height - 315 / 6);
    cloudsArray.push(new Clouds(x, y, xTwo, yTwo, xThree, yThree));
  }

  /* Display clouds */
  for (let i = 0; i < 3; i++) {
    cloudsArray[i].update();
    cloudsArray[i].draw();
  }

  /* Splicing clouds */
  if (
    cloudsArray[0].x + 400 / 3 < 0 &&
    cloudsArray[0].xTwo + 400 / 3 < 0 &&
    cloudsArray[0].xThree + 400 / 3 < 0
  ) {
    cloudsArray.splice(0, 1);
  }

  /* Pushing new truncks */
  if (upperTruncksArray.length < 5) {
    randomTrunkLength = (Math.trunc(Math.random() * 4) + 1);
    let height = (randomTrunkLength * canvas.height) / 6;

    if (randomTrunkLength == 1) {
        this.imageNameTop = shortTrunkImage;
        this.imageNameBottom = largeTrunkImage;
    }
    if (randomTrunkLength == 2) {
        this.imageNameTop = mediumTrunkImage;
        this.imageNameBottom = largeTrunkImage;
    }
    if (randomTrunkLength == 3) {
        this.imageNameTop = largeTrunkImage;
        this.imageNameBottom = mediumTrunkImage;
    }
    if (randomTrunkLength == 4) {
        this.imageNameTop = largeTrunkImage;
        this.imageNameBottom = shortTrunkImage;
    }

    let heightTwo = (5 * canvas.height) / 6 - height;
    upperTruncksArray.push(new Trunks((9 * canvas.width) / 7, -40, height, imageNameTop));
    lowerTruncksArray.push(new Trunks((9 * canvas.width) / 7, canvas.height + 40, -heightTwo, imageNameBottom));
  }

  /* Detecting bird-trunk contact */
  for (let i = 0; i < 5; i++) {
    if (
      (player.y + player.radius / 2 >
        lowerTruncksArray[i].y + lowerTruncksArray[i].height &&
        lowerTruncksArray[i].x < canvas.width / 2 + player.radius &&
        lowerTruncksArray[i].x > canvas.width / 2 - lowerTruncksArray[i].width) ||
      (player.y - player.radius / 1.4 <
        upperTruncksArray[i].y + upperTruncksArray[i].height &&
        upperTruncksArray[i].x < canvas.width / 2 + player.radius &&
        upperTruncksArray[i].x > canvas.width / 2 - upperTruncksArray[i].width)
    )   
    {animateFall = true};
    

    /* Display trunks */
    upperTruncksArray[i].update();
    lowerTruncksArray[i].update();
    upperTruncksArray[i].draw();
    lowerTruncksArray[i].draw();
  }

  /* Animating bird fall */
    if (animateFall) {
    lost = true;
    for (let i = 0; i < upperTruncksArray.length; i++) {
      lowerTruncksArray[i].dx = 0;
      upperTruncksArray[i].dx = 0;
    }
    for (let i = 0; i < 3; i++) {
      cloudsArray[i].dx = 0;
    }
    player.xAngle -= 0.07;
    if (player.xAngle >= -Math.PI) {
    player.yAngle = -Math.PI / 4;
    }
    if (player.xAngle <= -Math.PI) {
      player.yAngle += 0.07;
    }
    if (!yMaxed) {
      yBoundary += 0.2;
      player.y -= yBoundary;
      if (yBoundary > 3) {
        yMaxed = true;
      }
    }
     player.x -= 0.8;
  }

  /* Splicing trunks */
  if (upperTruncksArray[0].x + canvas.width / 7 < 0) {
    upperTruncksArray.splice(0, 1);
    lowerTruncksArray.splice(0, 1);
  }

  /* Display Plyaer */
  player.update();
  player.draw();

  /* Calculating score */
  for (let i = 0; i < upperTruncksArray.length; i++) {
    if (Math.abs(upperTruncksArray[i].x - canvas.width / 2) < 1.9) {
      scoreValue ++
    }
  }

  /* Display score */
  displayScore();
}
