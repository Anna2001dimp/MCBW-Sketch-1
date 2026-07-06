let grid = [];
let cols = 100;
let rows = 100;
let loc = 50;

let bgColor;
let lineColor;

let waveActive = false;
let waveStartFrame = 0;

function setup() {
  createCanvas(600, 600);

  bgColor = color(120, 90, 255);
  lineColor = color(0, 120);

  let rowSize = height / rows;
  let colSize = width / cols;

  for (let i = 0; i < cols; i++) {
    grid[i] = [];

    for (let j = 0; j < rows; j++) {
      grid[i][j] = new Cell(
        colSize / 2 + i * colSize,
        rowSize / 2 + j * rowSize,
        rowSize / 2,
        i * loc + j * loc
      );
    }
  }
}

function draw() {
  background(bgColor);

  let centerX = width / 2;
  let centerY = height / 2;

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      grid[i][j].update();
      grid[i][j].display(
        centerX,
        centerY,
        bgColor,
        lineColor,
        waveActive,
        waveStartFrame
      );
    }
  }

  
}

function mousePressed() {
  let centerX = width / 2;
  let centerY = height / 2;

  if (dist(mouseX, mouseY, centerX, centerY) < 40) {
    waveActive = true;
    waveStartFrame = frameCount;
  }
}