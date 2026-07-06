class Cell {
  constructor(x0, y0, r, angle) {
    this.r = r;
    this.angle = angle;
    this.x0 = x0;
    this.y0 = y0;

    this.x = 0;
    this.y = 0;
  }

  update() {
    this.x = this.r * cos(this.angle);
    this.y = this.r * sin(this.angle);
    this.angle += 0.10;
  }

  display(centerX, centerY, bgColor, lineColor, waveActive, waveStartFrame) {
    let px = this.x0 + this.x;
    let py = this.y0 + this.y;

    let d = dist(px, py, centerX, centerY);
    let maxD = dist(0, 0, centerX, centerY);

    let fadeAmount = 0;

    if (waveActive) {
      let elapsed = frameCount - waveStartFrame;

      // Außen zuerst, innen später
      let delay = map(d, maxD, 0, 0, 80);

      fadeAmount = constrain((elapsed - delay) / 35, 0, 1);
    }

    let currentColor = lerpColor(lineColor, bgColor, fadeAmount);

    stroke(currentColor);
    strokeWeight(0.2);

    line(px, py, centerX, centerY);
  }
}