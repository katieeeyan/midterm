// Midterm - Moving Kandinsky
// Inspired by Wassily Kandinsky's "Squares with Concentric Circles" (1913).
// Click to add a new ring. Press any key to start over.

// VARIABLES
let numRings = 12;
let bgColor = '#F7C6D9'; // pink

// ARRAYS
let palette = ['#D7263D', '#F46036', '#F2C14E', '#1B998B', '#2E294E', '#3E92CC', '#111111'];
let rings = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  makeRings();
}

function draw() {
  background(bgColor);

  // LOOP: every ring displays, moves and bounces
  for (let i = 0; i < rings.length; i++) {
    rings[i].display();
    rings[i].update();
    rings[i].keepInCanvas();
  }
}

// fill the array with new Ring objects
function makeRings() {
  rings = [];
  for (let i = 0; i < numRings; i++) {
    rings.push(new Ring(palette));
  }
}

// click: add a new ring where the mouse is
function mousePressed() {
  let r = new Ring(palette);
  r.x = mouseX;
  r.y = mouseY;
  rings.push(r);
}

// any key: start over
function keyPressed() {
  makeRings();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
