let titleImg;
let myFont;


let scene = 0;


let cloudX = [130, 390, 650];
let cloudY = [120, 170, 110];

let cloudGet = [false, false, false];

let cloudCount = 0;

let personX = 400;
let personY = 430;

let targetX = 400;
let targetY = 200;


let buildingX = [70, 220, 370, 520, 670];

let dadBuilding;
let wrongBuilding = 0;

function preload() {

  titleImg = loadImage("cloudbread.jpg");

  myFont = loadFont("nanum.ttf");

}

function setup() {

  createCanvas(800, 600);

  textFont(myFont);

  dadBuilding = int(random(5));

}

function draw() {

  if (scene == 0) {

    background(190, 220, 245);

    image(
      titleImg,
      0,
      0,
      800,
      450
    );


    fill(255);
    noStroke();

    rect(
      250,
      500,
      300,
      60
    );


    fill(50);
    textSize(26);

    text(
      "클릭해서 시작하기",
      340,
      538
    );

  }


  else if (scene == 1) {

    background(190, 220, 245);


    fill(50);
    noStroke();

    textSize(30);

    text(
      "구름빵을 만들어보자!",
      30,
      45
    );


    for (let i = 0; i < 3; i++) {

      if (cloudGet[i] == false) {

        drawCloud(
          cloudX[i],
          cloudY[i]
        );

      }

    }


    drawBowl();

    if (cloudCount >= 1) {

      drawSmallCloud(350, 390);

    }

    if (cloudCount >= 2) {

      drawSmallCloud(400, 380);

    }

    if (cloudCount >= 3) {

      drawSmallCloud(450, 390);

    }


    fill(80);
    noStroke();

    textSize(19);

    text(
      "구름 " + cloudCount + " / 3",
      365,
      490
    );


    fill(50);

    textSize(20);


    if (cloudCount < 3) {

      text(
        "하늘의 구름을 클릭해서 그릇에 담아주세요.",
        305,
        555
      );

    }


    if (cloudCount == 3) {

      text(
        "그릇을 클릭해서 구름빵을 만들어보세요!",
        305,
        555
      );

    }

  }


  else if (scene == 2) {

    background(190, 220, 245);


    fill(50);
    noStroke();

    textSize(30);

    text(
      "구름빵 완성!",
      30,
      45
    );


    drawBowl();

    fill(210, 145, 60);

    ellipse(
      400,
      375,
      120,
      80
    );


    fill(240, 180, 80);

    ellipse(
      385,
      360,
      60,
      30
    );


    fill(110, 70, 30);

    textSize(17);

    text(
      "구름빵",
      385,
      382
    );


    drawPerson(
      personX,
      personY
    );

    fill(50);
    noStroke();

    textSize(20);

    text(
      "구름빵을 클릭해서 먹고 하늘로 날아가보세요!",
      290,
      155
    );

  }

  else if (scene == 3) {

    background(190, 220, 245);


    fill(50);
    noStroke();

    textSize(32);

    text(
      "냠냠!",
      30,
      50
    );


    textSize(20);

    text(
      "구름빵을 먹으니 몸이 두둥실 가벼워졌어요!",
      30,
      82
    );


    drawPerson(
      personX,
      personY
    );


    fill(210, 145, 60);
    noStroke();

    ellipse(
      personX + 35,
      personY,
      35,
      25
    );


    fill(50);

    textSize(20);

    text(
      "클릭해서 아빠에게 구름빵을 전해주러 가세요!",
      250,
      255
    );

  }


  else if (scene == 4) {

    background(190, 220, 245);


    fill(50);
    noStroke();

    textSize(30);

    text(
      "아빠에게 구름빵을 전해주자!",
      30,
      45
    );


    for (let i = 0; i < 5; i++) {

      drawBuilding(
        buildingX[i],
        350
      );

    }


    if (personX < targetX) {

      personX = personX + 2;

    }

    if (personX > targetX) {

      personX = personX - 2;

    }

    if (personY < targetY) {

      personY = personY + 2;

    }

    if (personY > targetY) {

      personY = personY - 2;

    }


    drawPerson(
      personX,
      personY
    );


    fill(50);
    noStroke();

    textSize(19);

    text(
      "클릭한 방향으로 날아가 아빠가 있는 빌딩을 찾아보세요!",
      30,
      80
    );

  }


  else if (scene == 5) {

    background(190, 220, 245);


    fill(50);
    noStroke();

    textSize(34);

    text(
      "아빠를 찾았다!",
      290,
      70
    );


    textSize(24);

    text(
      "구름빵 배달 성공!",
      305,
      110
    );


    drawBuilding(
      buildingX[dadBuilding],
      350
    );


    drawPerson(
      buildingX[dadBuilding] + 25,
      230
    );

    drawDad(
      buildingX[dadBuilding] + 75,
      230
    );


    fill(210, 145, 60);
    noStroke();

    ellipse(
      buildingX[dadBuilding] + 40,
      290,
      35,
      25
    );


    fill(50);

    textSize(21);

    text(
      "아빠, 구름빵 가져왔어요!",
      285,
      555
    );

  }


  else if (scene == 6) {

    background(190, 220, 245);


    fill(50);
    noStroke();

    textSize(32);

    text(
      "어? 아빠가 아니에요!",
      260,
      65
    );


    textSize(20);

    text(
      "이 빌딩에는 다른 사람들이 일하고 있네요.",
      255,
      100
    );


    drawBuilding(
      buildingX[wrongBuilding],
      350
    );


    drawWorker(
      buildingX[wrongBuilding] + 25,
      260
    );

    drawWorker(
      buildingX[wrongBuilding] + 75,
      260
    );


    drawPerson(
      buildingX[wrongBuilding] + 50,
      150
    );


    fill(50);
    noStroke();

    textSize(21);

    text(
      "화면을 클릭하면 다시 출발합니다!",
      270,
      555
    );

  }

}


function mouseClicked() {

  if (scene == 0) {

    scene = 1;

  }


  else if (scene == 1) {

    for (let i = 0; i < 3; i++) {

      if (
        cloudGet[i] == false &&
        dist(
          mouseX,
          mouseY,
          cloudX[i],
          cloudY[i]
        ) < 60
      ) {

        cloudGet[i] = true;

        cloudCount =
          cloudCount + 1;

      }

    }


    if (
      cloudCount == 3 &&
      mouseX > 300 &&
      mouseX < 500 &&
      mouseY > 350 &&
      mouseY < 470
    ) {

      scene = 2;

    }

  }


  else if (scene == 2) {

    if (
      dist(
        mouseX,
        mouseY,
        400,
        375
      ) < 70
    ) {

      scene = 3;

    }

  }


  else if (scene == 3) {

    scene = 4;

    personX = 400;
    personY = 180;

    targetX = 400;
    targetY = 180;

  }


  else if (scene == 4) {

    targetX = mouseX;
    targetY = mouseY;


    for (let i = 0; i < 5; i++) {

      if (
        mouseX > buildingX[i] &&
        mouseX < buildingX[i] + 100 &&
        mouseY > 350
      ) {


        if (i == dadBuilding) {

          scene = 5;

        }


        else {

          wrongBuilding = i;

          scene = 6;

        }

      }

    }

  }


  else if (scene == 6) {

    scene = 4;

    personX = 400;
    personY = 180;

    targetX = 400;
    targetY = 180;

  }

}


function drawCloud(x, y) {

  fill(255);
  noStroke();

  ellipse(
    x,
    y,
    90,
    55
  );

  ellipse(
    x - 35,
    y + 8,
    60,
    45
  );

  ellipse(
    x + 35,
    y + 8,
    60,
    45
  );

}


function drawSmallCloud(x, y) {

  fill(255);
  noStroke();

  ellipse(
    x,
    y,
    55,
    30
  );

  ellipse(
    x - 20,
    y + 5,
    35,
    25
  );

  ellipse(
    x + 20,
    y + 5,
    35,
    25
  );

}


function drawBowl() {

  fill(225, 175, 120);
  noStroke();

  ellipse(
    400,
    430,
    220,
    90
  );


  fill(190, 220, 245);

  ellipse(
    400,
    400,
    190,
    55
  );

}


function drawBuilding(x, y) {

  fill(120);
  noStroke();

  rect(
    x,
    y,
    100,
    250
  );


  fill(240, 220, 120);


  for (let i = 0; i < 4; i++) {

    rect(
      x + 20,
      y + 25 + i * 50,
      20,
      25
    );


    rect(
      x + 60,
      y + 25 + i * 50,
      20,
      25
    );

  }

}


function drawPerson(x, y) {

  fill(255, 220, 180);
  noStroke();

  ellipse(
    x,
    y,
    55,
    55
  );


  fill(50);

  ellipse(
    x - 10,
    y - 5,
    5,
    5
  );

  ellipse(
    x + 10,
    y - 5,
    5,
    5
  );


  fill(235, 100, 100);

  rect(
    x - 22,
    y + 27,
    44,
    65
  );


  stroke(235, 100, 100);

  line(
    x - 20,
    y + 45,
    x - 50,
    y + 65
  );

  line(
    x + 20,
    y + 45,
    x + 50,
    y + 65
  );

  stroke(70);

  line(
    x - 10,
    y + 92,
    x - 15,
    y + 125
  );

  line(
    x + 10,
    y + 92,
    x + 15,
    y + 125
  );

}


function drawWorker(x, y) {

  fill(255, 220, 180);
  noStroke();

  ellipse(
    x,
    y,
    45,
    45
  );


  fill(50);

  ellipse(
    x - 8,
    y - 3,
    4,
    4
  );

  ellipse(
    x + 8,
    y - 3,
    4,
    4
  );


  fill(80, 100, 150);

  rect(
    x - 18,
    y + 22,
    36,
    55
  );


  stroke(80, 100, 150);

  line(
    x - 18,
    y + 35,
    x - 35,
    y + 55
  );

  line(
    x + 18,
    y + 35,
    x + 35,
    y + 55
  );


  stroke(60);

  line(
    x - 8,
    y + 77,
    x - 12,
    y + 105
  );

  line(
    x + 8,
    y + 77,
    x + 12,
    y + 105
  );

}

function drawDad(x, y) {

  fill(255, 220, 180);
  noStroke();

  ellipse(
    x,
    y,
    50,
    50
  );


  fill(60);

  rect(
    x - 22,
    y - 25,
    44,
    10
  );

  fill(50);

  ellipse(
    x - 9,
    y - 3,
    4,
    4
  );

  ellipse(
    x + 9,
    y - 3,
    4,
    4
  );


  fill(70, 90, 130);

  rect(
    x - 20,
    y + 25,
    40,
    65
  );


  stroke(70, 90, 130);

  line(
    x - 20,
    y + 40,
    x - 40,
    y + 60
  );

  line(
    x + 20,
    y + 40,
    x + 40,
    y + 60
  );


  stroke(50);

  line(
    x - 10,
    y + 90,
    x - 15,
    y + 125
  );

  line(
    x + 10,
    y + 90,
    x + 15,
    y + 125
  );

}