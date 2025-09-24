//Global Cariables
  //let x = width/2;
  //let y = height/2;
let x,y,d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(800, 800);
  background('green');

  //local Variables
  x = width/2;
  y = height/2;
  d = 400;

  circle(x, y, d);
  circle(x, y, d/2);
  circle(x, y, d/3);
  circle(x, y, d/4);
}

function draw() {

  rectMode(CENTER);
  rect(x, y, d/6);

}