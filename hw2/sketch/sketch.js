let circleX = 0;        
let circleY = 0;        
let circleSize = 0;     

let circleR = 0;      
let circleG = 0;   
let circleB = 0;     
let circleAlpha = 0;   

let lineLength = 0;     
let lineAngle = 0;      
let lineWeight = 0;     
let lineAlpha = 0;      

function setup() {
  createCanvas(400, 400); 
  background(0);        
}

function draw() {
  
}

function mousePressed() {
  
  circleX = mouseX;
  circleY = mouseY;

  
  circleSize = random(15, 40);

  circleR = random(100, 256);
  circleG = random(100, 256);
  circleB = random(100, 256);
  circleAlpha = random(150, 230); 

  noStroke(); 
  fill(circleR, circleG, circleB, circleAlpha);
  circle(circleX, circleY, circleSize);

  lineLength = random(30, 200);
  lineAngle = random(0, TWO_PI);
  lineWeight = random(1, 3);
  lineAlpha = random(100, 200);

  push(); 
  translate(mouseX, mouseY); 
  rotate(lineAngle); 

  stroke(circleR, circleG, circleB, lineAlpha);
  strokeWeight(lineWeight);
  line(0, 0, lineLength, 0);

  pop();
}

function keyPressed() {
  
  if (key == "b" || key == "B") {
    background(0)
  }
  
}