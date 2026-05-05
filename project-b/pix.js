class Pix {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.s = 0.2;
    this.pix = cam.get();
    this.pix2= pg.get();
  }
  display() {
    push();
    translate(this.x, this.y);
    scale(this.s);
    image(this.pix, 0, 0, 360, 400);
    image(this.pix2, 0, 0, 360, 400);
    pop();
  }
  organize(x, y) {
    this.x = lerp(this.x, x, 0.1);
    this.y = lerp(this.y, y, 0.1);
  }
}
