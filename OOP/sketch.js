let c;
function setup() {
  createCanvas(400, 400);
  c = new Cloud()
  // x = width / 2;
  // y = height / 2;
}

function draw() {
  background(220);
  c.display();
  c.update();
  c.drawArms()
  //x=width/2
  //y=height/2+100*noise(frameCount*0.01)
  //drawCloud(x, y, 1);
}

class Cloud{
  constructor(){
    this.x = width / 2;
    this.y = height / 2;
    this.s = 1;
  }
  display(){
  push(); 
  translate(this.x,this.y);
  scale(this.s);
  this.drawArms();
  noStroke();
  //body
  circle(0, 0, 100);
  //circles around
  for(let a = 0; a < 2*PI; a+=PI/6 ){
    push();
    rotate(a);
    circle(50,30, 50);
    pop();
  }
  //eyes
  fill(0);
  circle(-30, 0, 5);
  circle(30, 0, 5);
  arc(0, 0, 30, 30, 0, PI);
  pop();
}
update(){
  this.y=height/2+100*noise(frameCount*0.01)
}

drawArms() {
    //arms
    push();
    beginShape();
    let lineLength = 100;
    noFill();
    for (let i = -lineLength; i <= lineLength; i += lineLength / 20) {
    strokeWeight(10);
    let v =  25*sin(frameCount * 0.1 - i/(20));
      vertex(i, v);
    }
    endShape();
    pop();
  }

  
}
