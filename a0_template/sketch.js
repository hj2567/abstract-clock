// Triple Halo Clock

let lastPrintedMinute = -1;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(RADIANS);
  colorMode(RGB, 255);
  pixelDensity(2);
}

function draw() {
  const hr24 = hour();
  const hr12 = (hr24 % 12 === 0) ? 12 : (hr24 % 12);
  const mn = minute();  
  const sec = second();

  // Log minute() only once per minute
  if (mn !== lastPrintedMinute) {
    console.log(mn);
    lastPrintedMinute = mn;
  }

  const secT = sec / 60;
  const minT = (mn + secT) / 60;

  const cx = width / 2;
  const cy = height / 2;

  const baseR = min(width, height) * 0.14; // p5 min() works again

  // Matte black background
  background(6, 6, 8, 40);

  push();
  translate(cx, cy);

  // Palette
  const gold = color(212, 175, 55);
  const goldSoft = color(212, 175, 55, 90);
  const guide = color(255, 255, 255, 14);

  //Inner Circle
  const rSec = baseR;

  noFill();
  stroke(guide);
  strokeWeight(1);
  circle(0, 0, rSec * 2);

  const secA = -HALF_PI + TWO_PI * secT;
  const sx = cos(secA) * rSec;
  const sy = sin(secA) * rSec;

  // Glow
  noStroke();
  fill(212, 175, 55, 30);
  circle(sx, sy, rSec * 0.28);

  fill(gold);
  circle(sx, sy, rSec * 0.14);

  // Middle Circle
  const rMin = baseR * 2.1;

  noFill();
  stroke(guide);
  strokeWeight(1);
  circle(0, 0, rMin * 2);

  stroke(goldSoft);
  strokeWeight(max(2, rMin * 0.08));
  strokeCap(ROUND);
  arc(
    0, 0,
    rMin * 2, rMin * 2,
    -HALF_PI,
    -HALF_PI + TWO_PI * minT
  );

  // Outer Circle
  const rHrOuter = baseR * 3.4;
  const rHrInner = baseR * 3.0;

  for (let i = 0; i < 12; i++) {
    const hourNum = (i === 0) ? 12 : i;
    const a = map(i, 0, 12, -HALF_PI, TWO_PI - HALF_PI);
    const isCurrent = hourNum === hr12;

    stroke(isCurrent ? gold : color(255, 255, 255, 22));
    strokeWeight(isCurrent ? 3 : 1.2);
    strokeCap(ROUND);

    line(
      cos(a) * rHrInner,
      sin(a) * rHrInner,
      cos(a) * rHrOuter,
      sin(a) * rHrOuter
    );
  }

  // Center dot
  noStroke();
  fill(255, 255, 255, 20);
  circle(0, 0, 3);

  pop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
