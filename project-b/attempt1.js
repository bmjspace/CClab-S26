function setup() {
  createCanvas(windowWidth, windowHeight);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}



class Keyboard {
  constructor() {
    this.keys = [];

    let keyW = 40;
    let keyH = 40;
    let startX = 50;
    let startY = 50;
    let gap = 5;

    // QWERTY rows
    let rows = [
      "QWERTYUIOP",
      "ASDFGHJKL",
      "ZXCVBNM"
    ];

    for (let r = 0; r < rows.length; r++) {
      let row = rows[r];

      // offset middle rows slightly (like real keyboard)
      let offset = r * 20;

      for (let i = 0; i < row.length; i++) {
        let x = startX + i * (keyW + gap) + offset;
        let y = startY + r * (keyH + gap);

        this.keys.push(new Key(x, y, keyW, keyH, row[i]));
      }
    }

    // Optional: Space bar
    this.keys.push(new Key(startX + 100, startY + 3 * (keyH + gap), 200, keyH, "SPACE"));
  }

  display() {
    for (let key of this.keys) {
      key.display();
    }
  }

  handleClick(mx, my) {
    for (let key of this.keys) {
      let result = key.checkClick(mx, my);
      if (result) {
        return result === "SPACE" ? " " : result;
      }
    }
    return null;
  }

  handlePress(){
    for (let key of this.keys) {
      if (key.isPressed) {
        return key.label === "SPACE" ? " " : key.label;
      }
    }
    return null;
  }

  releaseAll() {
    for (let key of this.keys) {
      key.release();
    }
  }
}


// from here is the key function (the key that shows on top of the keyboard) 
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
    fill(this.isPressed ? 200 : 255); // the question mark key we learned we breifly talked about in class means the if function}
   

    if(this.label === "SPACE" ) {
      rect(this.x, this.y, this.w, this.h, 10);
    } else{
       circle(this.x + this.w / 2, this.y + this.h / 2, 28);
    }

    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    text(this.label, this.x + this.w / 2, this.y + this.h / 2);
  }

  checkClick(mx, my) {
    if (
      mx > this.x &&
      mx < this.x + this.w &&
      my > this.y &&
      my < this.y + this.h
    ) {
      this.isPressed = true;
      return this.label;
    }
    return null;
  }

  release() {
    this.isPressed = false;
  }
}

let keyboard;
let typed = "";


function setup() {
  createCanvas(windowWidth, windowHeight);
  keyboard = new Keyboard();
}

function draw() {
  background(255);

  keyboard.display();

  textSize(20);
  fill(0);
  text("Typed: " + typed, 50, 250);
}

function mousePressed() {
  let key = keyboard.handlePress();
  if (key) {
    typed += key;
  }
}

function mouseReleased() {
  keyboard.releaseAll();
}

