let terrainPalette = ["#1f3a60", "#3d7ea6", "#e0ca82", "#4a7c59", "#6b6d76", "#ffffff"];

let tileResolution = 10; 

function setup() {
  createCanvas(400, 400);
  noLoop();
}

function draw() {
  background(0);
  let tileSize = width / tileResolution;

  for (let i = 0; i < tileResolution; i++) {
    for (let j = 0; j < tileResolution; j++) {
      let x = i * tileSize;
      let y = j * tileSize;

      let noiseScale = 0.08;
      let terrainIndex = intNoise(i, j, noiseScale, terrainPalette.length);
      
      terrainIndex = constrain(terrainIndex, 0, terrainPalette.length - 1);
      
      fill(terrainPalette[terrainIndex]);
      noStroke();
      rect(x, y, tileSize, tileSize);

      let detailSize = wideNoise(i, j, 0.15, tileSize);
      
      let detailColorIndex = (terrainIndex + 1) % terrainPalette.length;
      fill(terrainPalette[detailColorIndex]);
      circle(x + tileSize / 2, y + tileSize / 2, detailSize);
    }
  }
}


function wideNoise(x, y, scale, maxVal) {
  let n = noise(x * scale, y * scale);
  return map(n, 0.2, 0.8, 0, maxVal, true);
}

function intNoise(x, y, scale, maxVal) {
  return floor(wideNoise(x, y, scale, maxVal));
}