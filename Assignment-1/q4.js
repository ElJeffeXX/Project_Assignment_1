const prompt = require('prompt-sync')();
let pie = 3.14;
let radius = parseInt(prompt("Enter the radius of the circle"));
let two = 2;
let Circumference = two * pie * parseInt(radius);
console.log("Circumference of a circle with a radius of "+radius +" is "+ Circumference );