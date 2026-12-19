let crushLevel = 0; 

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(245, 250, 255);

  let isMouseIn = false;

  if (crushLevel == 0) {
    isMouseIn = (mouseX > 150)
             && (mouseX < 250)
             && (mouseY > 80)
             && (mouseY < 305);
  } else if (crushLevel == 1) {
    isMouseIn = (mouseX > 165)
             && (mouseX < 235)
             && (mouseY > 101)
             && (mouseY < 280);
  } else if (crushLevel == 2) {
    isMouseIn = (mouseX > 135)
             && (mouseX < 265)
             && (mouseY > 151)
             && (mouseY < 265);
  } else {
    isMouseIn = (mouseX > 105)
             && (mouseX < 295)
             && (mouseY > 210)
             && (mouseY < 295);
  }

  if (isMouseIn) {
    fill(190, 225, 240); 
    stroke(40, 120, 170);
    strokeWeight(3);
  } else if (crushLevel > 0) {
    fill(190, 225, 240); 
    stroke(90, 150, 180);
    strokeWeight(2);
  } else {
    fill(130, 205, 240); 
    stroke(90, 150, 180);
    strokeWeight(2);
  }

  if (crushLevel == 0) {
    ellipse(200, 115, 100, 20);
    rect(150, 115, 100, 170);
    ellipse(200, 285, 100, 20);

    fill(127);
    rect(185, 80, 30, 25);
  }

  else if (crushLevel == 1) {
    ellipse(200, 135, 70, 18);
    rect(165, 135, 70, 135);
    ellipse(200, 270, 70, 18);

    line(165, 185, 235, 195); 
    line(165, 220, 235, 210);

    fill(127);
    rect(185, 101, 30, 25); 
  }

  else if (crushLevel == 2) {
    ellipse(200, 185, 130, 18);
    rect(135, 185, 130, 70);
    ellipse(200, 255, 130, 18);

    line(135, 210, 265, 225);
    line(135, 235, 265, 220);

    fill(127);
    rect(185, 151, 30, 25);
  }

  else {
    ellipse(200, 245, 190, 25);
    rect(105, 245, 190, 35);
    ellipse(200, 280, 190, 25);

    line(120, 260, 280, 270);

    fill(127);
    rect(185, 210, 30, 25);
  }

  noStroke();
  fill(70);
  textAlign(CENTER);
  textSize(15);
  text("물병을 클릭해 보세요!", 200, 345);
  text("R 키를 누르면 처음 상태로 돌아갑니다.", 200, 370);
}

function mousePressed() {
  let isMouseIn = false;

  if (crushLevel == 0) {
    isMouseIn = (mouseX > 150)
             && (mouseX < 250)
             && (mouseY > 80)
             && (mouseY < 305);
  } else if (crushLevel == 1) {
    isMouseIn = (mouseX > 165)
             && (mouseX < 235)
             && (mouseY > 101)
             && (mouseY < 280);
  } else if (crushLevel == 2) {
    isMouseIn = (mouseX > 135)
             && (mouseX < 265)
             && (mouseY > 151)
             && (mouseY < 265);
  } else {
    isMouseIn = (mouseX > 105)
             && (mouseX < 295)
             && (mouseY > 210)
             && (mouseY < 295);
  }

  if (isMouseIn) {
    if (crushLevel < 3) {
      crushLevel = crushLevel + 1;
    }
  }
}

function keyPressed() {
  if (key == "r" || key == "R") {
    crushLevel = 0;
  }
}