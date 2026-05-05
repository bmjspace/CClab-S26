let scanned1 = [];
let scanned2 = [];
let scanned3 =[];
let collage;

let pg;
let cam;

// camera layout
let camX, camY, camW, camH;

// image grid
let img = [];
let gridSizeX = 360 * 0.2;
let gridSizeY = 400 * 0.2;
let indexX = 0;
let indexY = 0;
let x = [];
let y = [];

let happyquote, happy;
let Xhappyquote, Yhappyquote;
let Xhappy, Yhappy;
let camera;
let Xcamera, Ycamera;

let typed = "";


function preload() {
  for (let i = 1; i <= 5; i++) {
    scanned1.push(loadImage("Happinessphrase_page-000" + i + ".jpg"));
  }
  for (let i = 1; i <= 5; i++) {
    scanned2.push(loadImage("pic" + i + ".jpg"));
  }
  for (let i = 1; i <= 1; i++) {
    scanned3.push(loadImage("camera" + i + ".jpg"));
 }
  collage = loadImage("Senior-Collage-2024-Brenna-Mei-James-official1.jpg");

  mySound = loadSound("camerashotsound.mp3");

  mySound2= loadSound("PharrellWilliams-Happy.mp3");
}


function setup() {
  createCanvas(windowWidth, windowHeight);

  cam = createCapture(VIDEO);
  cam.size(640, 480);
  cam.hide();

  // define camera layout once
  camW = cam.width * 0.8;
  camH = cam.height * 0.8;
  camX = width - camW - 20;
  camY = height * 0.25;

  // drawing layer
  pg = createGraphics(camW, camH);

  // animation prep
  eraseBg(scanned1, 10);
  happyquote = crop(scanned1, 1000, 800, 580, 1100);

  eraseBg(scanned2, 10);
  happy = crop(scanned2, 1000, 900, 700, 1000);


  eraseBg(scanned3, 10);
  camera = crop(scanned3, 1000, 800, 700, 1200);


  // animation positions
  Xhappyquote = width * 0.58;
  Yhappyquote = height * 0.0004;
  Xhappy = width * 0.04;
  Yhappy = height * 0.04;
  Xcamera = width * 0.58;
  Ycamera = height * 0.65;

  // grid setup
  for (let v = 0; v < gridSizeY * 6; v += gridSizeY) {
    for (let u = 0; u < gridSizeX * 6; u += gridSizeX) {
      x[indexX] = 0.265 * width + u;
      indexX++;
    }
  }
  for (let v = 0; v < gridSizeY * 6; v += gridSizeY) {
    for (let u = 0; u < gridSizeX * 6; u += gridSizeX) {
      y[indexY] = 0.25 * height + v;
      indexY++;
    }
  }
}


function draw() {
  background(255, 230, 230);

  // camera code 
  push();
  translate(camX + camW, camY);
  scale(-1, 1);
  image(cam, 0, 0, camW, camH);
  pop();
  image(pg, camX, camY);
  // draw lines
  if (mouseIsPressed) {
    drawShape();
  }
  image(collage, 0.005 * width, 0.25 * height, cam.width * 0.6, cam.height);

  // mouse moving device 
  circle(mouseX, mouseY, 10);

  // image grid
  for (let i = 0; i < img.length; i++) {
    img[i].display();
    img[i].organize(x[i % x.length], y[i % y.length]);
  }

  if (img.length > x.length) {
    img.splice(0, 1);
  }

  // animations
  let animate1 = floor((frameCount / 150) % happyquote.length);
  //font size 
  image(happyquote[animate1], Xhappyquote, Yhappyquote, 750, 750);

  let animate2 = floor((frameCount / 150) % happy.length);
  //font size 
  image(happy[animate2], Xhappy, Yhappy, 800, 800);

  let animate3 = floor((frameCount / 150) % camera.length);
  //font size 
  image(camera[animate3], Xcamera, Ycamera, 850, 850);


}

function drawShape() {
  if (
    mouseX > camX && mouseX < camX + camW &&
    mouseY > camY && mouseY < camY + camH
  ) {
    pg.stroke(0);
    pg.strokeWeight(5);

    pg.line(
      mouseX - camX,
      mouseY - camY,
      pmouseX - camX,
      pmouseY - camY
    );
  }
}


function keyPressed() {
  img.push(new Pix(mouseX, mouseY));
  pg.clear();
  if (key == " ") {
    typed += " ";
  } else if (keyCode == BACKSPACE) {
    typed = typed.slice(0, -1);
  } else if (key.length == 1) {
    typed += key.toLowerCase();
  }
   if (mySound.isPlaying() == false) {
    mySound.play();
  } 
 if (mySound2.isPlaying() == false) {
  mySound2.loop();
}
}

function crop(imgs, x, y, w, h) {
  let cropped = [];
  for (let i = 0; i < imgs.length; i++) {
    cropped.push(imgs[i].get(x, y, w, h));
  }
  return cropped;
}

function eraseBg(imgs, threshold) {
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