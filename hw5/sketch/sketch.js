let tables = [];

let names = [
  "Daehak-dong",
  "Mangwon 1-dong",
  "Jeonnong 1-dong",
  "Jongno",
  "Jingwan-dong"
];

let dates = [
  "10/28",
  "10/29",
  "10/30",
  "10/31",
  "11/01"
];

let days = [
  28,
  29,
  30,
  31,
  1
];

let selectedPlace = 0;
let selectedDate = 0;

let colors;

function preload() {

  tables[0] = loadTable("daehak_temp.csv", "csv");
  tables[1] = loadTable("mangwon_temp.csv", "csv");
  tables[2] = loadTable("jeonnong_temp.csv", "csv");
  tables[3] = loadTable("jongno_temp.csv", "csv");
  tables[4] = loadTable("jingwan_temp.csv", "csv");
}


function setup() {

  createCanvas(900, 700);

  colors = [
    color(230, 90, 90),
    color(70, 130, 220),
    color(70, 170, 110),
    color(180, 110, 210),
    color(230, 160, 60)
  ];
}


function draw() {

  background(245);

  fill(30);
  noStroke();

  textSize(26);
  text("Seoul Temperature", 40, 45);

  fill(100);
  textSize(14);
  text("2026.10.28 - 11.01", 40, 70);


  for (let i = 0; i < 5; i++) {

    let x = 40 + i * 164;

    if (i == selectedPlace) {
      fill(colors[i]);
    } else {
      fill(225);
    }

    noStroke();

    rect(
      x,
      95,
      150,
      45
    );


    if (i == selectedPlace) {
      fill(255);
    } else {
      fill(70);
    }

    textSize(12);

    text(
      names[i],
      x + 10,
      123
    );
  }


  for (let i = 0; i < 5; i++) {

    let x = 40 + i * 100;

    if (i == selectedDate) {
      fill(colors[selectedPlace]);
    } else {
      fill(225);
    }

    noStroke();

    rect(
      x,
      160,
      85,
      35
    );


    if (i == selectedDate) {
      fill(255);
    } else {
      fill(70);
    }

    textSize(12);

    text(
      dates[i],
      x + 20,
      183
    );
  }

  let temps = [];
  let hours = [];

  let tempSum = 0;
  let tempCount = 0;

  let minTemp = 100;
  let maxTemp = -100;


  for (
    let i = 1;
    i < tables[selectedPlace].getRowCount();
    i++
  ) {

    let data =
      tables[selectedPlace].getRow(i).arr;


    if (data.length == 6) {

      
      let forecastNum =
        Number(data[2]);

      let tempNum =
        Number(data[3]);

      let dayNum =
        Number(data[4]);

      let hourNum =
        Number(data[5]);



      hourNum =
        int(hourNum / 100);


      

      if (
        dayNum == days[selectedDate] &&
        forecastNum == 1 &&
        !isNaN(tempNum)
      ) {

        temps.push(tempNum);

        hours.push(hourNum);

        tempSum += tempNum;

        tempCount++;


        if (tempNum < minTemp) {

          minTemp = tempNum;

        }


        if (tempNum > maxTemp) {

          maxTemp = tempNum;

        }
      }
    }
  }


  

  let averageTemp = 0;


  if (tempCount > 0) {

    averageTemp =
      tempSum / tempCount;

  }


  fill(colors[selectedPlace]);

  textSize(23);

  text(
    names[selectedPlace] +
    " / " +
    dates[selectedDate],
    40,
    240
  );


  fill(255);
  noStroke();

  rect(
    40,
    265,
    250,
    85
  );


  fill(100);
  textSize(13);

  text(
    "MIN TEMP",
    60,
    290
  );


  fill(colors[selectedPlace]);
  textSize(27);


  if (tempCount > 0) {

    text(
      minTemp.toFixed(1) + " C",
      60,
      325
    );

  } else {

    text("-", 60, 325);
  }


  
  fill(255);

  rect(
    325,
    265,
    250,
    85
  );


  fill(100);
  textSize(13);

  text(
    "AVERAGE TEMP",
    345,
    290
  );


  fill(colors[selectedPlace]);
  textSize(27);


  if (tempCount > 0) {

    text(
      averageTemp.toFixed(1) + " C",
      345,
      325
    );

  } else {

    text("-", 345, 325);
  }



  fill(255);

  rect(
    610,
    265,
    250,
    85
  );


  fill(100);
  textSize(13);

  text(
    "MAX TEMP",
    630,
    290
  );


  fill(colors[selectedPlace]);
  textSize(27);


  if (tempCount > 0) {

    text(
      maxTemp.toFixed(1) + " C",
      630,
      325
    );

  } else {

    text("-", 630, 325);
  }


 

  fill(40);
  noStroke();

  textSize(15);

  text(
    "Hourly Temperature Change",
    40,
    395
  );




  stroke(225);

  line(70, 430, 840, 430);
  line(70, 493, 840, 493);
  line(70, 557, 840, 557);



  stroke(190);

  line(
    70,
    430,
    70,
    620
  );

  line(
    70,
    620,
    840,
    620
  );


  fill(100);
  noStroke();

  textSize(11);

  text("30 C", 30, 434);
  text("20 C", 30, 497);
  text("10 C", 30, 561);
  text("0 C", 38, 624);


  text(
    "Temperature (C)",
    70,
    415
  );


  text(
    "00:00",
    70,
    645
  );

  text(
    "06:00",
    260,
    645
  );

  text(
    "12:00",
    450,
    645
  );

  text(
    "18:00",
    640,
    645
  );

  text(
    "24:00",
    805,
    645
  );


  text(
    "Time (KST)",
    405,
    675
  );


  if (temps.length > 1) {

    stroke(colors[selectedPlace]);

    noFill();


    for (
      let i = 0;
      i < temps.length - 1;
      i++
    ) {


      let x1 = map(
        hours[i],
        0,
        24,
        70,
        840
      );


      let x2 = map(
        hours[i + 1],
        0,
        24,
        70,
        840
      );



      let y1 = map(
        temps[i],
        0,
        30,
        620,
        430
      );


      let y2 = map(
        temps[i + 1],
        0,
        30,
        620,
        430
      );


      line(
        x1,
        y1,
        x2,
        y2
      );
    }


    noStroke();

    fill(colors[selectedPlace]);


    for (
      let i = 0;
      i < temps.length;
      i++
    ) {

      let x = map(
        hours[i],
        0,
        24,
        70,
        840
      );


      let y = map(
        temps[i],
        0,
        30,
        620,
        430
      );


      ellipse(
        x,
        y,
        6,
        6
      );
    }
  }


  if (tempCount == 0) {

    fill(120);
    noStroke();

    textSize(14);

    text(
      "No temperature data",
      350,
      520
    );
  }
}



function mousePressed() {


  if (
    mouseY >= 95 &&
    mouseY <= 140
  ) {

    for (let i = 0; i < 5; i++) {

      let x = 40 + i * 164;


      if (
        mouseX >= x &&
        mouseX <= x + 150
      ) {

        selectedPlace = i;

      }
    }
  }



  if (
    mouseY >= 160 &&
    mouseY <= 195
  ) {

    for (let i = 0; i < 5; i++) {

      let x = 40 + i * 100;


      if (
        mouseX >= x &&
        mouseX <= x + 85
      ) {

        selectedDate = i;

      }
    }
  }
}