

//
let dataIn;
let data;
let bins = 20;
let hist = [];
let minV, maxV;




// loading
function preload() {
    dataIn = loadTable('data.csv', 'csv', 'header');
}





function setup() {
    let canv = createCanvas(400, 450);


    canv.parent('histogram'); // use div to pull in image

    data = dataIn.getColumn('Time_To_Live').map(Number);


    // min and max
    minV = min(data);
    maxV = max(data);

    // TODO - Dont hardcode
    let binWidth = 14

    // def bing height
    for (let i = 0; i < bins; i++) {
        hist[i] = 0;
    }

    //
    for (let d of data) {
        // citation: https://p5js.org/reference/p5/floor/ used to scale to 0
        // d - minV shifts minimum to 0
        // floor to get bin index
        let idx = floor((d - minV) / binWidth);

        // DEBUG - needed to adjust down max bin bc idx starts at 0
        // TODO - DEBUG
        if (idx >= bins) idx = bins - 1;

        // KEY - INCREMENT BIN COUNT for IDX (core data)
        hist[idx]++;
    }
    ///////////////
}


// margins yay!
const margL = 56;
const margBot = 49;
const margTop = 19;
const margR = 17;





// plat space will be less the margins so need to reduce it
function marginWidth() { return width - margL - margR; }
function marginHeight() { return height - margTop - margBot; }













function draw() {
    background(240);
    drawGrid();


    let binWidth = marginWidth() / bins;
    let maxFreq = max(hist);

    /*
     * Citations:
     *    data: https://www.unb.ca/cic/datasets/iotdataset-2023.html
     *
     *   https://p5js.org/examples/repetition-histogram/
     *
     *  started with a   k modified version of https://archive.p5js.org/examples/image-processing-histogram.html
     */
    //



    // here are the guts of the histogram, get the frequency for each bin which i hardcoded for now
    for (let i = 0; i < bins; i++) {
        let freq = hist[i];
        let h = map(freq, 0, maxFreq, 0, marginHeight()); // map onto canvas with weird 0,0 nuance
        let x = margL + i * binWidth;
        let y = margTop + marginHeight() - h;
        fill(100, 150, 250);
        rect(x, y, binWidth, h);


        //
        // add toolop, use mouseX and Y which is built in - i actually did this on my last assignemnt too..
        if (mouseX > x && mouseX < x + binWidth && mouseY > y && mouseY < margTop + marginHeight()) {
            fill(0);
            textAlign(CENTER);
            text(freq, x + binWidth / 2, y - 5);
        }
    }

    axisPlot();
}

function drawGrid() {
    stroke(200);

    // add grid lines
    for (let x = margL; x <= width - margR; x += 20) {
        line(x, margTop, x, height - margBot);
    }

    // and again for y axix
    for (let y = margTop; y <= height - margBot; y += 20) {
        line(margL, y, width - margR, y);
    }
}
// ########


function axisPlot() {
    let maxHisBin = max(hist); // for reference
    // console.log(maxHisBin)

    stroke(0);
    // x
    line(margL, height - margBot, width - margR, height - margBot);
    // y
    line(margL, margTop, margL, height - margBot);

    fill(0);
    noStroke();

    // X-axis
    textAlign(CENTER);
    text("Time To Live -", margL + marginWidth() / 2, height - 5);

    // Y-axis ( using example above boxplot)
    push();
    translate(12, margTop + marginHeight() / 2);
    rotate(-HALF_PI);
    textAlign(CENTER);
    text("Frequency (Count Essentially)", 0, 0);
    pop();

    // labes on axis

    let numXTicks = 10;
    textAlign(CENTER);


    // tick lines
    for (let i = 0; i <= numXTicks; i++) {
        let val = map(i, 0, numXTicks, minV, maxV);
        let x = map(i, 0, numXTicks, margL, width - margR);

        // use 0 decimal places
        text(val.toFixed(0), x, height - margBot + 15);
    }

    // y ticks --
    //
    //
    //
    let numYTicks = 7;
    textAlign(RIGHT);

    // loop and plot loop and plot
    for (let i = 0; i <= numYTicks; i++) {
        let val = map(i, 0, numYTicks, 0, maxHisBin);
        let y = map(i, 0, numYTicks, height - margBot, margTop);
        text(val.toFixed(0), margL - 5, y + 4); // less dec
    }
}



//


