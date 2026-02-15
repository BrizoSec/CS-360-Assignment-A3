





let inboundData;
let data;
let minVal, maxVal;
// initialized mandatory vars



// like others
function preload() {
    inboundData = loadTable('data.csv', 'csv', 'header');
}


// draw canvas
function setup() {
    //////// using prior example
    let c = createCanvas(400, 400);
    c.parent('stripplot-chase');


    // plotting total size of packets
    data = inboundData.getColumn('Tot size').map(Number);
    minVal = min(data);
    maxVal = max(data);

    // TODO - Cleanup before submission, dont need this anymore
    // console.log('Total data point loaded', data.length);
    // console.log('Min valu', minVal, '| Max value ------    \t', maxVal);

    stripPlot();
    // noLoop();
}


// marg
const marginLeftSide = 65, marginBottom = 45, marginTop = 15;
const marginRightSide = 15;



function stripPlot() {
    // background grids
    background(240);
    addGrid();

    // console.log('Drawing', data.length, 'points with jitter     ');
    noStroke();


    for (let v of data) {
        let yVal = map(v, minVal, maxVal, height - marginBottom, marginTop);
        let xVal = random(marginLeftSide + 20, width - marginRightSide - 20); // respective of borders
        // let xVal // here is the jitter (using random and bounded into column width to prevent it from going all oger the graph --
        fill(100, 150, 250, 180);

        // add dot
        ellipse(xVal, yVal, 6, 6);
    }

    addAxis();

}


// REFERNCE - https://editor.p5js.org/anabun/sketches/3Ch35ie77

// class Jitter {
//     constructor(){
//       this.x = random(width);
//       this.y = random(height);
//       this.diameter = random(30,100);
//       this.speed=5;
//     }
//
//   move(){
//     this.x += random(-this.speed, this.speed);
//     this.y += random(-this.speed, this.speed);
//   }
//
//   display(){
//     angleMode(DEGREES)
//       noStroke();
//       fill(this.x, this.diameter, this.y);
//     arc(this.x, this.y, this.diameter,this.diameter,30,330,PIE);
//     arc(this.x + this.diameter, this.y, this.diameter,this.diameter,210,150,PIE);
//     arc(this.x + this.diameter/2, this.y - this.diameter/2, this.diameter,this.diameter,120,60,PIE);
//     arc(this.x + this.diameter/2, this.y + this.diameter/2, this.diameter,this.diameter,300,240,PIE);
//
//
//   }
//   }














// same
function addGrid() {
    stroke(200);

    // same as all th other examples
    for (let x = marginLeftSide; x <= width - marginRightSide; x += 25) {
        line(x, marginTop, x, height - marginBottom);
    }
    // same
    for (let y = marginTop; y <= height - marginBottom; y += 25) {
        line(marginLeftSide, y, width - marginRightSide, y);
    }
}



// same
function addAxis() {
    stroke(0);
    line(marginLeftSide, height - marginBottom, width - marginRightSide, height - marginBottom); // X
    line(marginLeftSide, marginTop, marginLeftSide, height - marginBottom);                  // Y



    fill(0);
    noStroke();

    // xtitle
    textAlign(CENTER);
    textSize(12);
    text("Total Packet Size", marginLeftSide + (width - marginRightSide - marginLeftSide) / 2, height - 8);

    // Y title (rotated) - copied from histogram
    push();
    translate(14, marginTop + (height - marginBottom - marginTop) / 2);
    rotate(-HALF_PI);
    textAlign(CENTER);
    textSize(12);
    text("Total Packet Size (Count)  ", 0, 0);
    pop();

    // Y ticks
    textAlign(RIGHT);
    textSize(14);
    let numTicks = 10;
    for (let i = 0; i <= numTicks; i++) {
        let val = map(i, 0, numTicks, minVal, maxVal);
        let y = map(i, 0, numTicks, height - marginBottom, marginTop);
        // no decimals for this round
        text(val.toFixed(0), marginLeftSide - 5, y + 4);
    }


    //// b
}


/*
 * CITATIONS ------ Used data and random for this plot, citing as a result
 *   https://www.unb.ca/cic/datasets/iotdataset-2023.html &  https://p5js.org/reference/p5/random/
 */

