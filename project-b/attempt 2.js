let scanned1 = [];
let scanned2 = [];
let pg;
let collage;

//image grid set up 
let img = [];
let gridSizeX = 360 * 0.2;
let gridSizeY = 400 * 0.2;
let indexX = 0;
let indexY = 0;
let x = [];
let y = [];


function preload() {
  for (let i = 1; i <= 5; i++) {
    scanned1.push(loadImage("happinessphrase_page-000" + i + ".jpg"));
  }
  for (let i = 1; i <= 6; i++) {
    scanned2.push(loadImage("pic" + i + ".jpg"));
  }
  collage = loadImage("Senior-Collage-2024-Brenna-Mei-James-official1.jpg");
   //mySound = loadSound("beat.mp3");
}

let keyboard;
let typed = "";


class Key {
  constructor(x, y, w, h, label) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.label = label;
    this.isPressed = false;
  }

  display() {
    stroke(0);
    fill(255);
    //circle(this.x + this.w / 2, this.y + this.h / 2, 32);

    if(this.label = "SPACE" ) {
      rect(this.x, this.y, this.w, this.h, 10);
    } else{
       circle(this.x + this.w / 2, this.y + this.h / 2, 32);
    }

    // highlight circle when pressed
    if (this.isPressed) {
      fill(200, 100, 100);
      noStroke();
      circle(this.x + this.w / 2, this.y + this.h / 2, 28);
    }

    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(14);
    text(this.label, this.x + this.w / 2, this.y + this.h / 2);
  }

  press(k) {
    // if (k.toLowerCase() = this.label) {
    //   this.isPressed = true;
    // }
  }

  release() {
    this.isPressed = false;
  }
}

class Keyboard {
  constructor(x,y) {
    this.keys = [];
    this.x = x;
    this.y = y; 
    let keyW = 40;
    let keyH = 40;
    let startX = this.x;
    let startY = this.y;
    let gap = 10;

    let rows = [
      "QWERTYUIOP",
      "ASDFGHJKL",
      "ZXCVBNM"
    ];

    for (let r = 0; r < rows.length; r++) {
      let row = rows[r];
      let offset = r * 20;

      for (let i = 0; i < row.length; i++) {
        let x = startX + i * (keyW + gap) + offset;
        let y = startY + r * (keyH + gap);

        this.keys.push(new Key(x, y, keyW, keyH, row[i]));
      }
    }

    // spacebar
    this.keys.push(new Key(startX + 100, startY + 3 * (keyH + gap), 200, keyH, "SPACE"));
  }

  display() {
    for (let key of this.keys) {
      key.display();
    }
  }

  handleKeyPress(k) {
    for (let key of this.keys) {
      key.press(k);
    }
  }

  releaseAll() {
    for (let key of this.keys) {
      key.release();
    }
  }
}



let happyquote;
let Yhappyquote;
let Xhappyquote;
let cam;
let happy;
let Yhappy;
let Xhappy;
//let Xstep1;
//let Ystep1;


function setup() {
  createCanvas(windowWidth, windowHeight);
  //keyboard location
  keyboard = new Keyboard(0.34*windowWidth, 0.77*windowHeight);
  //animation section
  eraseBg(scanned1, 10);
  happyquote=crop(scanned1, 1000,1000,700,1000);
  eraseBg(scanned2,10);
  happy=crop(scanned2, 1000,1000,700,1000);
//location of the animated quotes
  Xhappyquote = 0.45*windowWidth;
　Yhappyquote = 0.15*windowHeight;
  Xhappy = 0.042*windowWidth;
  Yhappy = 0.045*windowHeight;
  // Xstep1 = 0.065*windowWidth;
  // Ystep1 = 0.075*windowHeight;
  cam = createCapture(VIDEO); 
  pg = createGraphics(cam.width*0.8, cam.height*0.8);
  cam.hide(); 

  //for the image grid
  for (let v = 0; v < gridSizeY * 6; v += gridSizeY) {
    for (let u = 0; u < gridSizeX * 6; u += gridSizeX) {
      x[indexX] = 0.265 * width+u;
      indexX++;
    }
  }
  for (let v = 0; v < gridSizeY * 6; v += gridSizeY) {
    for (let u = 0; u < gridSizeX * 6; u += gridSizeX) {
      y[indexY] = 0.25 * height+v;
      indexY++;
     // console.log(y);
    }
  }
}

//add images to the grid 
function keyPressed() {
  //image(capture, width/2, 0, 360, 400);
  img.push(new Pix(mouseX, mouseY));
  pg.clear();
}

//line drawing on camera

function drawShape() {
  let camX = 0.995 * width - 0.8 * cam.width;
  let camY = 0.25 * height;
  let camW = cam.width * 0.8;
  let camH = cam.height * 0.8;

  if (
    mouseX > camX && mouseX < camX + camW &&
    mouseY > camY && mouseY < camY + camH
  ) {
    pg.strokeWeight(5);
    pg.line(
      mouseX - camX,
      mouseY - camY,
      pmouseX - camX,
      pmouseY - camY
    );
  }
}
// function drawShape() {
//    // pg.background
//   pg.strokeWeight(5);
//   pg.line(mouseX-(0.995 * width - 0.8*cam.width), mouseY - 0.25 * height, pmouseX - (0.995 * width - 0.8*cam.width), pmouseY - 0.25 * height);
// }
function draw() {
  background(255, 230, 230);
  push();
  scale(-1,1);
  translate(-width, 0);
  //location of the images
  image(cam, 0.005 * width, 0.25 * height, cam.width * 0.80, cam.height*0.80);
  pop();
  image(collage, 0.005 * width, 0.25 * height,cam.width * 0.60, cam.height);

  if (mouseIsPressed) {
    drawShape();
  }

//pg.background(255,0,0); 
// image(pg, 0.005 * width, 0.25 * height);

 image(pg,0.995 * width - 0.8*cam.width, 0.25 * height, cam.width * 0.80, cam.height*0.80);
circle(mouseX,mouseY, 10);


  //image grid
   for (let i = 0; i < img.length; i++) {
    img[i].display();
   // console.log(i%img.length);
    img[i].organize(x[i%x.length], y[i%y.length]);
  }
  if (img.length > x.length) {
    img.splice(0, 1);
  }

  let animate1 = floor((frameCount / 50) % happyquote.length);
  image(
    happyquote[animate1],
    Xhappyquote,
    Yhappyquote,
    happyquote[0].width *0.8,
    happyquote[0].height *0.8
  );
  let animate2 = floor((frameCount / 50) % happy.length);
  image(
    happy[animate2],
    Xhappy,
    Yhappy,
    happy[0].width *0.8,
    happy[0].height *0.8
  );
//   let animate3 = floor((frameCount / 50) % step1.length);
//   image(
//     step1[animate3],
//     Xstep1,
//     Ystep1,
//     step1[0].width *0.8,
//     step1[0].height *0.8
//   );

  

  //keyboard.display();

  fill(0);
  textSize(23);
  textAlign(LEFT, CENTER);
  text("Step 1: Type one word that means happiness to you!: " + typed, 50, 40);
}

// function mousePressed() {
//   keyboard.handleKeyPress(key);

//   if (key == " ") {
//     typed += " ";
//   } else if (keyCode == BACKSPACE) {
//     typed = typed.slice(0, -1);
//   } else if (key.length == 1) {
//     typed += key.toLowerCase();
//   }
// }

function keyReleased() {
  keyboard.releaseAll();
}

function crop(imgs, x, y, w, h) {
  let cropped = [];
  for (let i = 0; i < imgs.length; i++) {
    cropped.push(imgs[i].get(x, y, w, h));
  }
  return cropped;
}

function eraseBg(imgs, threshold = 10) {
  for (let i = 0; i < imgs.length; i++) {
    let img = imgs[i];
    img.loadPixels();
    for (let j = 0; j < img.pixels.length; j += 4) {
      let d = 255 - img.pixels[j];
      d += 255 - img.pixels[j + 1];
      d += 255 - img.pixels[j + 2];
      if (d < threshold) {
        img.pixels[j + 3] = 0;
      }
    }
    img.updatePixels();
    }
}


