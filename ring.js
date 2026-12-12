// CLASS: Ring
// Based on the Week 6 mover class.
// Each Ring is two circles, one inside the other.
// It drifts around, bounces off the walls, and has a spinning line.

class Ring {
  constructor(palette) {
    this.x = random(width);
    this.y = random(height);
    this.size = random(60, 180);

    this.xDir = random(-1.5, 1.5);
    this.yDir = random(-1.5, 1.5);

    this.numCircles = 2;

    this.colors = [];
    for (let i = 0; i < this.numCircles; i++) {
      this.colors.push(palette[floor(random(palette.length))]);
    }

    this.angle = random(360);
    this.rotSpeed = random(-2, 2);
  }

  display() {
    push();
    translate(this.x, this.y);

    noStroke();
    for (let i = 0; i < this.numCircles; i++) {
      let d = this.size * (1 - i / this.numCircles);
      fill(this.colors[i]);
      circle(0, 0, d);
    }

    rotate(this.angle);
    stroke(20);
    strokeWeight(3);
    line(-this.size * 0.6, 0, this.size * 0.6, 0);
    pop();
  }

  update() {
    this.x += this.xDir;
    this.y += this.yDir;
    this.angle += this.rotSpeed;
  }

  keepInCanvas() {
    if (this.x > width || this.x < 0) {
      this.xDir = -this.xDir;
    }
    if (this.y > height || this.y < 0) {
      this.yDir *= -1;
    }
  }
}
