const prompt = require('prompt-sync')();
let pie = 3.14;
let radius = parseInt(prompt("Enter the radius of the circle"));
let area = pie * parseInt(radius) * parseInt(radius);
console.log("Area of a circle with a radius of "+radius +" is "+ area )