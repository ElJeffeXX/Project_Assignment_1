const prompt = require('prompt-sync')();
let P = parseInt(prompt("Enter the principal Amount"));
let R = parseInt(prompt("Enter the Rate of interest"));
let T = parseInt(prompt("Enter the time in days"));
let SI = (parseInt(P) * parseInt(R) * parseInt(T)) / 100;
console.log("The simple intrest with a Principal amount of " + P +" Rate of interest of " + R +" and "+ T +" days, is " + SI)