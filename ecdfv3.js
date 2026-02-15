
/*
 *   Data website --> https://www.unb.ca/cic/datasets/iotdataset-2023.html
 *
 *
 *
 * citation -
 *   https://p5js.org/reference/p5/map/

 */



let raw_input_data;
let chart_data;
let minVal, maxVal;




function preload() {
    raw_input_data = loadTable('data.csv', 'csv', 'header');
}




// margins - axis labels (left, bottom, top, right)
const leftMarg = 60, bottomMarg = 45, topMarg = 15, rightMarg = 15;



// init set up
function setup() {
    let canv = createCanvas(400, 420);


    canv.parent('ecdf-v3'); // saw this loading technique   from an example online
    chart_data = raw_input_data.getColumn('Time_To_Live').map(Number).sort((a, b) => a - b); // sorted asc

    //
    minVal = min(chart_data);
    maxVal = max(chart_data);

    draw();
    // noLoop(); // debugging only
}




function draw() {
    background(240);

    //
    addGridLines();

















    let datasetLen = chart_data.length;

    //
    for (let i = 0; i < datasetLen; i++) {

        // x and y are set to points to plot
        // citation: example i started from - https://gist.github.com/zwang155/e2ed21a25a81cf60d009b9fe242a6381
        let x = map(chart_data[i], minVal, maxVal, leftMarg, width - rightMarg);
        let y = map(i / datasetLen, 0, 1, height - bottomMarg, topMarg);
        // height is flipped due to the 0,0 being in top left
        // and we have to plot i/len to get the cumulative proportion value

        // need to draw a line from current x to next x value
        let subsequentX =
            map(chart_data[i+1], minVal, maxVal, leftMarg, width - rightMarg)
        // console.log("subsequentX: " + subsequentX)


        stroke(100, 150, 250);
        line(x, y, subsequentX, y);
        //
    }


    //
    drawAxis(); // x and y axis

}



//

function addGridLines() {
    stroke(200);

    // loop over increments of 20 from left to right active space
    for (let x = leftMarg; x <= width - rightMarg; x += 20) {
        line(x, topMarg, x, height - bottomMarg);
    }
    // same as before but y axis
    for (let y = topMarg; y <= height - bottomMarg; y += 20) {
        line(leftMarg, y, width - rightMarg, y);
    }
}


// basic axis
function drawAxis() {
    stroke(0);
    line(leftMarg, height - bottomMarg, width - rightMarg, height - bottomMarg);
    line(leftMarg, topMarg, leftMarg, height - bottomMarg);




    // add labels
    fill(0);
    noStroke();

    // X-axis
    // X-axis title
    textAlign(CENTER);
    textSize(13);
    text("Time To Live (TTL)", leftMarg + (width - rightMarg - leftMarg) / 2, height - 8);




    // Y-axis title (rotated) (copied from my assignment 2 answer)
    push();
    translate(14, topMarg + (height - bottomMarg - topMarg) / 2);
    rotate(-HALF_PI);
    textAlign(CENTER);
    textSize(12);
    text("Proportion  of Observations", 0, 0);
    pop();




    // x ticke marks
    textAlign(CENTER);
    textSize(10);
    let numXTicks = 6;

    // add six marks evenly
    for (let i = 0; i <= numXTicks; i++) {
        let val = map(i, 0, numXTicks, minVal, maxVal);
        let x = map(i, 0, numXTicks, leftMarg, width - rightMarg);
        text(val.toFixed(0), x, height - bottomMarg + 15);
    }

    // y axis (0.0 to 1.0)
    textAlign(RIGHT);
    let numYTicks = 8; // trying 8
    for (let i = 0; i <= numYTicks; i++) {
        let val = i / numYTicks;
        let y = map(val, 0, 1, height - bottomMarg, topMarg);



        text(val.toFixed(2), leftMarg - 5, y + 4); // more detail
        // looks good

    }
}




