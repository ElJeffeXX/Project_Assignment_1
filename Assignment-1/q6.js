const prompt = require('prompt-sync')();
let side = parseInt(prompt("Enter the length of the sides of the cube"));
let area = parseInt(side) * parseInt(side) * parseInt(side);
console.log("The area of a cube with a side length of "+side +" is "+ area );