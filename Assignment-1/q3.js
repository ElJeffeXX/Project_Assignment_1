const prompt = require('prompt-sync')();
let base = parseInt(prompt("Enter the base of the triangle"));
let height = parseInt(prompt("Enter the height of the triangle"));
let half = 0.5;
let area = half * parseInt(base) * parseInt(height);
console.log("The Area of the triangle is " +area );