const prompt = require('prompt-sync')();
let length = parseInt(prompt("Enter the length of the rectangle"));
let width = parseInt(prompt("Enter the width of the rectangle"));

let perimeter = parseInt(length) + parseInt(length) + parseInt(width) + parseInt(width)
console.log("The perimeter of the rectangle is "+perimeter)