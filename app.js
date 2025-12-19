
// question no 1 


// question no 2

// integrar wala sawal

var num1 = prompt("Enter first integer:");
var num2 = prompt("Enter second integer:");
if (num1 > num2) {
    alert("The larger integer is: " + num1);
}
else if (num2 > num1) {
    alert("The larger integer is: " + num2);
}
else {
    alert("Both integers are equal: " + num1);
}

// question no 3

var number = prompt("Enter a number:");
if (number > 0) {
    alert("The number is positive.");
} else if (number < 0) {
    alert("The number is negative.");
}
else {
    alert("The number is zero.");
}

// question no 4 

let character = prompt("Enter a single character:");

if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u' || ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U') {
    alert(character + " is a vowel.");
}
else {
    alert(character + " is not a vowel.");
}

question no 5 

user passwarod wala sawwal

var correctPassword = "sameer123";

var userPassword = prompt("Enter your password:");

if (userPassword === "sameer123" || userPassword === "sameer1234") {
    alert("Your password is correct");
} 

else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} 
else {
    alert("Incorrect password");
}

// var greeting question no 6

var hour = 13;
if (hour < 18) {
    alert("Good day");
}
 else {
    alert("Good evening");
}

// question no 7

var time = prompt("Enter time in 24-hour format (1900 for 7 PM):");

if (time >= 0000 && time < 1200) {
    alert("Good morning");
} 
 else if (time >= 1200 && time < 1700) {
    alert("Good afternoon");
}
  
else if (time >= 1700 && time < 2100) {
    alert("Good evening");

}
 else if (time >= 2100 && time <= 2359) {
    alert("Good night");
}

