document.write("<h3>1:basic artimatic</h3>");
var num1 = 15;
var num2 = 5;
var sum = num1 + num2;
document.write("Sum" + sum + "<br>");

var num1 = 15;
var num2 = 4;

console.log("Addition: " + (num1 + num2));
console.log("Subtraction: " + (num1 - num2));
console.log("Multiplication: " + (num1 * num2));
console.log("Division: " + (num1 / num2));
console.log("Modulus: " + (num1 % num2));

document.write("<h3>2:movie tickets</h3>");

var ticketPrice = 450;
var numberOfTickets = 5;
var totalMovieCost = ticketPrice * numberOfTickets;
console.log("Total cost to buy 5 tickets is PKR " + totalMovieCost);

document.write("Total cost to buy 5 tickets is RS 2250");

document.write("<h3>3:Increment & Decrement</h3>");
var marks = 10; 
marks++; 
marks--;        
var finalScore = marks + 5;
console.log("Final Score: " + finalScore);

document.write("final score: 15")

document.write("<h3>4:multiply</h3>")

var num = 3;
for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
document.write("table 3x1=3")

document.write("<h3>5:shopping cart</h3>")
var item1Price = 3000;
var item2Price = 850;
var shippingCharges = 200;
var totalCartCost = item1Price + item2Price + shippingCharges;
console.log("Your total cart cost is PKR " + totalCartCost);

document.write("Your total cart cost is PKR 4050")


var result = ((5 + 5) * 10) / 2 % 3; 
console.log("Result: " + result);
document.write("<h3>multiplication</h3> <br> result 2")

var currentYear = 2026;
var birthYear = 2000;
var age = currentYear - birthYear;
console.log("They are either " + age + " or " + (age - 1) + " years old.");
document.write("<h3>age</h3> <br> 25")