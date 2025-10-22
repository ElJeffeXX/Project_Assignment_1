const prompt = require('prompt-sync')();
let pie = 3.14;
let radius = parseInt(prompt("Enter the radius of the cylinder"));
let height = parseInt(prompt("Enter the height of the cylinder"));
let Volume = parseInt(height) * pie * parseInt(radius) * parseInt(radius);
console.log("Circumference of a circle with a radius of "+radius +" and height of " + height +"is "+ Volume );