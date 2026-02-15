
/*
 * Data Source:
 *   Attack Upload - File from --> https://www.unb.ca/cic/datasets/iotdataset-2023.html
 *
 * used example from here to start: https://editor.p5js.org/nemecsek/sketches/VGArvwFjv (much more complicated example, dumbed it down a bit)
 *
 *   used this for reference on how to load data
 *   https://thecodingtrain.com/tracks/data-and-apis-in-javascript
 */



let dataRaw;
let data;
let q1, med, q3, iqr, lowWhisker, highWhisker, out;
// need to calculate outliers







function preload() {
    dataRaw = loadTable('data.csv', 'csv', 'header');
}








function setup() {
    // creat canvas
    let canv = createCanvas(550, 400);
    canv.parent('boxplot-drawing'); // use div tag to display
    data = dataRaw.getColumn('Header_Length').map(Number).sort((a, b) => a - b); // sort ascend

    // calc metrics form class
    q1 = quartIdx(data, 0.25); // get index of q1 element
    med = quartIdx(data, 0.5);
    q3 = quartIdx(data, 0.75);
    // per class
    iqr = q3 - q1;


    // get upper to calc high outs
    let upperBound = q3 + (1.5 * iqr);
    // console.log('upper bound -' + upperBound )
    let lowerBound = q1 - 1.5 * iqr;

    lowWhisker = data.find(d => d >= lowerBound); // bottom whisker (outside min val)




    // upper whisker on boxplot
    highWhisker = data.slice().reverse().find(d => d <= upperBound);
    
    out = data.filter(d => d < lowerBound || d > upperBound);

    draw();

    // temporary load once - debugging
    // noLoop();
}

function draw() {
    background(240);

    // add background grids
    addGridLines();


    // get min and max
    let data_min = min(data);
    let data_max = max(data);


    // map boxplot attributes onto canvas
    // ncecessary bc 0,0 is top left corner so need to flip y axis
    // 5.js map(value, fromLow, fromHigh, toLow, toHigh) function rescales a number from one range to another
    let y_q1 = map(q1, data_min, data_max, height - 40, 40);
    let y_median = map(med, data_min, data_max, height - 40, 40);
    let y_q3 = map(q3, data_min, data_max, height - 40, 40);
    let y_min = map(lowWhisker, data_min, data_max, height - 40, 40);
    // console.log('scr' + y_min)
    let y_max = map(highWhisker, data_min, data_max, height - 40, 40);




    stroke(0);

    // min and max lines
    line(width / 4, y_min, 3 * width / 4, y_min);
    line(width / 4, y_max, 3 * width / 4, y_max);

    // whisker lines
    drawingContext.setLineDash([5, 5]);
    line(width / 2, y_min, width / 2, y_q1);
    line(width / 2, y_max, width / 2, y_q3);

    // changeing lines b./c they look weird as dashes
    drawingContext.setLineDash([]);
    
    // main box
    fill(100, 150, 250);
    rect(width / 4, y_q3, width / 2, y_q1 - y_q3); //


    // median
    stroke(255, 0, 0);
    line(width / 4, y_median, 3 * width / 4, y_median);
    stroke(0);

    // outliers - highlight all
    for (let outlier of out) {
        let yOutlierLoc = map(outlier, data_min, data_max, height - 40, 40);


        //  picking random color for oultiner

        stroke(200, 0, 150);
        strokeWeight(1.5);
        fill(255, 20, 210, 220);
        ellipse(width / 2, yOutlierLoc, 12, 12);



        // print label on outlier
        noStroke();
        fill(180, 0, 0);
        // textAlign(LEFT);
        textSize(13);






        /////////////////////////////////////////////////



        text(outlier.toFixed(1), width / 2 + 10, yOutlierLoc + 4);
    }
    strokeWeight(1);
    stroke(0);
    
    addXYAxis(data_min, data_max);
    
    // Labels
    fill(0);

    // center doesnt work properly for some reason
    textAlign(LEFT);

    // text on right side for metrics
    text("Max - " + highWhisker.toFixed(1), 3 * width / 4 + 10, y_max);
    text("Q3 - " + q3.toFixed(1), 3 * width / 4 + 10, y_q3);
    text("Median - " + med.toFixed(1), 3 * width / 4 + 10, y_median);
    text("Q1  - " + q1.toFixed(1), 3 * width / 4 + 10, y_q1);
    text("Min - " + lowWhisker.toFixed(1), 3 * width / 4 + 10, y_min);
//
}






function addGridLines() {
    stroke(200);


    // console.log('addding grid lines')

    // add lines at every 20th value (horizontall)
    for (let i = 60; i < width -19; i += 20) {
        line(i, 20, i, height-20);
    }


    // add lines at every 20th value vertically
    for (let i = 20; i < height-19; i += 20) {
        line(60, i, width-20, i);
    }
}







function addXYAxis(min_val, max_val) {
    stroke(0);

    line(60, height - 20, width - 20, height - 20); // X

    line(60, 20, 60, height - 20);       // Y

    fill(0);

    // x label
    textAlign(CENTER);
    text("Header Length", width / 2, height - 5);

    // y labels
    textAlign(RIGHT);
    let numTicks = 6;


    // reference1: https://p5js.org/reference/p5/map/
    for (let i = 0; i <= numTicks; i++) {
        let val = map(i, 0, numTicks, min_val, max_val);
        let y = map(val, min_val, max_val, height - 40, 40);
        text(val.toFixed(1), 55, y);



    }
}



//
// Calculates a quantile from a sorted array using linear interpolation (Type 7 method).
// pos is the fractional index for the desired quantile, base is the lower index
// ciatation: https://en.wikipedia.org/wiki/Quantile#Estimating_quantiles_from_a_sample
function quartIdx(arr, q) {
    const pos = (arr.length - 1) * q; // get index position at q
    const base = Math.floor(pos); // get base index

    // return index of base
    return arr[base];
}



