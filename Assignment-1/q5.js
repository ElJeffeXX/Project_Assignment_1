const prompt = require('prompt-sync')();
let side = parseInt(prompt("Enter the length of the sides of the square"));
let area = parseInt(side) * parseInt(side);
console.log("The area of a square with a side length of "+side +" is "+ area );