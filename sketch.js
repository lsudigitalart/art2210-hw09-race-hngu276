let Egg1
let Egg2
let Egg3
let Egg4

let EggSpeed
let EggR1, EggR2, EggR3, EggR4, EggR5, EggR6, EggR7, EggR8, EggR9, EggR10, EggR11, EggR12
let EggSp1, EggSp2, EggSp3, EggSp4

function setup() {
  createCanvas(800, 600);
  img1 = loadImage("assets/hay.jpg");
  img2 = loadImage("assets/Eggy.PNG")

  EggR1 = random (1, 255)
  EggR2 = random (1, 255)
  EggR3 = random (1, 255)
  EggR4 = random (1, 255)
  EggR5 = random (1, 255)
  EggR6 = random (1, 255)
  EggR7 = random (1, 255)
  EggR8 = random (1, 255)
  EggR9 = random (1, 255)
  EggR10 = random (1, 255)
  EggR11 = random (1, 255)
  EggR12 = random (1, 255)

  EggSp1 = random (2, 6)
  EggSp2 = random (2, 6)
  EggSp3 = random (2, 6)
  EggSp4 = random (2, 6)

  Egg1 = new Egg (img2, 100, 50, 50, EggR1, EggR2, EggR3, EggSp1)
  Egg2 = new Egg (img2, 200, 50, 50, EggR4, EggR5, EggR6, EggSp2)
  Egg3 = new Egg (img2, 300, 50, 50, EggR7, EggR8, EggR9, EggSp3)
  Egg4 = new Egg (img2, 400, 50, 50, EggR10, EggR11, EggR12, EggSp4)

}

function draw() {
  background(220);

  push()
  tint(200)
  image(img1, 0, 0)
  pop()

  Egg1.display()
  Egg1.move()
  Egg1.interact()
  Egg1.restart()

  Egg2.display()
  Egg2.move()
  Egg2.interact()
  Egg2.restart()

  Egg3.display()
  Egg3.move()
  Egg3.interact()
  Egg3.restart()

  Egg4.display()
  Egg4.move()
  Egg4.interact()
  Egg4.restart()

  fill(255);
  textAlign(CENTER);
  textSize(20);
  text("Last one is a Rotten Egg!", width/2, 550);


}

function Egg (tempimg, tempY, tempWidth, tempHeight, tempR, tempG, tempB, tempSpeed) {
  this.img = tempimg
  this.width = tempWidth
  this.height = tempHeight
  this.speed = tempSpeed
  this.yPos = tempY
  this.xPos = 0
  this.Red = tempR
  this.Green = tempG
  this.Blue = tempB

  this.display = function () {
    tint(this.Red, this.Green, this.Blue)
    image(this.img, this.xPos, this.yPos, this.width, this.height)

    
  }

  this.move = function () {
    this.xPos = this.xPos + this.speed
  }

  this.interact = function () {
    if(mouseIsPressed){
      this.xPos = this.xPos + random (-2, 15)
      this.speed = random (2, 6)
    }
  }

  this.restart = function () {
    if (keyIsPressed){
    if(key === ' '){
      this.xPos = -50
      this.speed = random (2, 6)
      this.Red = random (1, 255)
      this.Green = random (1, 255)
      this.Blue = random (1, 255)
    }
  }
}

}