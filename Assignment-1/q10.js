const prompt = require('prompt-sync')();
let originalPrice, discount, finalPrice;

originalPrice= parseInt(prompt("Enter the original Price of the shirt"));
discount= parseInt(prompt("Enter discount offered"));

discount = discount/100 ;
finalPrice = (originalPrice - (originalPrice * discount));
console.log("The final price is "+ finalPrice)
