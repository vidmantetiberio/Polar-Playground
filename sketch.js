let x; 
let y; 
const numCircles = 60; //declariring constant for number of circles spinning, used in loop line 29
let newR, newG, newB; //variable storing values for New R,G,B used in lines 18-20 and 37-39

function setup() {
  //setting up the canvas
  createCanvas(windowWidth, windowHeight); //the canvas will be wide and tall as the window, creates web responsive canvas
  angleMode(DEGREES); 
}


function draw() {
  let back = document.getElementById("backgroundcolor").value; //back stores a value and has "backgroundcolor" id in th html file
  if (back == "light") {
    //if the value stored is corrisponds to "light", the background will be gray
    background("#9E9E9E");
  } else if (back == "random") {
    //if back stores "random" value the background will be a random color as defined below
    let newR = random(255); 
    let newB = random(0); 
    let newG = random(0);  

    background(newR, newG, newB); //new background colors based on the specified range color in the variables
  } else {
    background("rgb(0,0,0)"); 
  }

  translate(windowWidth / 2, windowHeight / 2); // centre point

  for (let i = 1; i < numCircles; i++) {
   cerchiBellissimi(i + 1);//calls the cerchiBellissimi function with encreasing values for each circle //
   let rotation = document.getElementById("rotation").value; 
   rotate(rotation); //rotate function takes the value stored in "rotation" defined above.
  
  }
    
    
}
//
////user function used for drawing circles 
 function cerchiBellissimi(radius) {
 const newR = random(255); 
 const newB = random(225); 
 const newG = random(225); 
 const r = map(frameCount, 0, 600, 0, 255); 
 const g = map(frameCount, 0, 600, 0, 200);
 const b = map(frameCount, 0,600, 255, 0); 
  let speed = document.getElementById("speedindicator").value;
 //"speed" value taken from html element called with id "speedindicator"
 for (let angle = 0; angle < 360; angle += 1) {
   const x = cos(speed * frameCount + angle) * 10 * radius;//x position of ellipse along the path
   const y = sin(1 + angle) * 10 * radius;//y position of ellipse along the path
   //Cos/sin functions used to create an oscillating circular path where x and y position is given by sine and cosine values
   //In speed*frameCount+angle we have spped defined as 1 multiplyng the frameCount so how fast each frame last, defining the overall speed in the motion. the moviment happens because x and y have a different position every time the frame starts.
   //Angle defines the angle starting point, in this case angle 1 and, as the loop says, considering all 360 degrees.//*10 increases by 10 the cos value, that normally is a value between 1 and -1.

   if (mouseIsPressed) {
     //if MouseIsPressed the ellispe fill will be random color valueindicated at the beginning of the function
     fill(newR, newG, newB);
   } else {
     //if mouse is not pressed the fill will be as r,g,b mapped values as indicated ate the beginning in the function cerchiBellssimi
     fill(r, g, b);
   }
   noStroke();
   ellipse(x, y, 1); //draws ellips with x,y cordinates and size 1
 }
}
let myAudio = document.querySelector('audio'); //adding audio 
myAudio.play(); 


