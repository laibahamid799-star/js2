///////////////////  START   /////////////////////////

///////////// chapter 1//////////////

///////// Alert////////

// Q1

// alert("Welcome to JavaScript!");

// Q2

//  alert("Error: Invalid input!");

// Q3

// alert("welcome to js land...Happy coding!");

// document.writeln("Welcome to JS land... <br> Happy coding!");

// Q4

// alert("welcome to js land...");

//  alert("Happy coding!");

//Q5

// alert("Hello...I can run JS through my web browser's console");


//////////////chapter 2///////////////

/////variables for strings/////

//Q1

//var username;

//Q2

//var myname = "lawiza hamid";

//Q3

// var message = "Hello world";
//alert(message);

// Q4

// var name = "lawiza hamid";
// var age  = 20 ;
// var course = "web and application development";

// alert (name);
// alert (age);
// alert (course);

 //Q5

// var pizza =`PIZZA
// PIZZ
// PIZ
// PI
// P`;

// alert(pizza);

// Q6

// var email ="lawiza@gmail.com";

// alert("my email address is "+email);

//Q7

// var book = "A smarter way to learn javascript";

// alert("I am trying to learn from the Book " + book);

// Q8

// document.writeln("yah! I can write HTML content through javasceipt");

//Q9

// var pattern="▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
// alert(pattern);
// document.writeln(pattern);

//////////// chapter 3 /////////////

//////variables for numbers//////

//Q1

// var age = 20;
// alert("I am " + age + " years old");

// Q2

//  var visit = 14;
// alert("You have visited this site " + visit + "times");

//  Q3
// var birthyear = 2003;
// document.writeln("My birth year is " + birthyear + "<br> Data type of my  decleared variable is number");

// Q4

// var name = "hamid";
// var product = "T-shirt";
// var quantity = 5;

// document.writeln(name + " ordered " + quantity + " " + product + "(s) on xyz clothing shirt store");


/////////////////chapter 4/////////////////////

//////////////variable names: legal and illegal/////////////////

// Q1

// var name, age, course;

// Q2

// legal variable names

// var myName;
// var name 1;
// var $name;
// var _name;
// var name_1;

//  illegal  variable names

// var 1name;
// var my-name;
// var my name;
// var @name;
// var #name;

//  Q3

// document.writeln("<h1>Rules for naming JS variables </h1><br><br>");
// document.writeln("Variable names can only contain letters, numbers, $ and _, for example $my_1stVariable <br>");
// document.writeln("Variables must begin with a letter, $ or _, for example $name, _name or name <br>");
// document.writeln("Variable names are case sensitive <br>");
// document.writeln("Variable names should not be JS keywords");

/////////////chapter 5//////////////

//////math expressions////////////

// Q1

// var num1 = 3;
// var num2 = 5;
// var sum = num1 + num2;
// document.writeln("The sum of " + num1 + " and " + num2 + " is " + sum );

// Q2 

// var num1 = 3;
// var num2 = 5;
// var sub = num1 - num2;
// var mul = num1 * num2;
// v
// ar div = num1 / num2;
// var mod = num1 % num2;

// document.writeln("The difference of " + num1 + "and " + num2 + " is " + sub + "<br>");
// document.writeln("The product of " + num1 + "and " + num2 + " is " + mul + "<br>");
// document.writeln("The division of " + num1 + "and " + num2 + " is " + div + "<br>");
// document.writeln("The modulus of " + num1 + "and " + num2 + " is " + mod + "<br>");

//Q3

// var num;
// document.writeln("Value after variable declaration is: " + num + "<br>");

// num = 5;
// document.writeln("value after variable initialization is : " + num + "<br>");

// num = num + 1;
// document.writeln("Value after variable increment is: " + num + "<br>");

// num = num + 7;
// document.writeln("Value after variable addition is: " + num + "<br>");

// num = num - 1;
// document.writeln("Value after variable decrement is: " + num + "<br>");

// num = num % 3;
// document.writeln("Value after variable modulus is: " + num + "<br>");

// num = num + 1;
// document.writeln("The final value is : " + num + "<br>");

// Q4 

// var ticketPrice = 600;
// var totalCost = ticketPrice * 5;
// document.writeln("Total cost to buy 5 tickets to a movie is " + totalCost + "PKR");

// Q5

// var num = 4;
// document.writeln("Table of " + num + "<br><br>");
// for(var i = 1; i <= 10; i++){
//     var result = num * i;
//     document.writeln( num + " x " + i + " = " + result + "<br>");
//     console.log(num + " x " + i + " = " + result);
    
// }

// Q6

// var celsius = 25;
// var farenheit = (celsius * 9/5) + 32;
// document.writeln(celsius + "°C is " + farenheit + "°F <br>");

// var farenheit = 70;
// var celsius = (farenheit - 32) * 5/9;
// document.writeln(farenheit + "°F is " + celsius + "°C <br>");

// Q7
// var item1Price = 650;
// var item2Price = 100;
// var item1Quantity = 3;
// var item2Quantity = 7;
// var shippingCharges = 100;

//  var totalCost = (item1Price * item1Quantity) + (item2Price * item2Quantity) + shippingCharges;
// document.writeln("<h1>Shopping Cart</h1><br>");
// document.writeln("Price of item 1 is " + item1Price + "<br>");
// document.writeln("Quantity of item 1 is " + item1Quantity + "<br>");
// document.writeln("Price of item 2 is " + item2Price + "<br>");
// document.writeln("Quantity of item 2 is " + item2Quantity + "<br>");
// document.writeln("Shipping charges " + shippingCharges + "<br><br>");
// document.writeln("Total cost of  your order is " + totalCost + "<br>);



// Q8
// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = (marksObtained / totalMarks) * 100;

// document.writeln("<h1>Marks Sheet</h1>"); 
// document.writeln("<br>"); 
// document.writeln("Total marks: " + totalMarks + "<br>");
// document.writeln("Marks obtained: " + marksObtained + "<br>");
// document.writeln("Percentage: " + percentage.toFixed(2) + "% <br>");

// Q9

// var usDollars = 10;
// var saudiRiyals = 25;
// var totalInPKR = (usDollars * 104.80) + (saudiRiyals * 28);
// document.writeln("<h1>Currency in PKR</h1><br>");
// document.writeln("Total currency in PKR: " + totalInPKR + "<br>");

// Q10

// var num = 5;
// var result = ((num + 5) * 10) / 2;
// document.writeln("The result of the expression is: " + result + "<br>");

// Q11

// var currentYear = 2023;
// var birthYear = 2003;
// var age = currentYear - birthYear;
// document.writeln("<h1>Age Calculator</h1><br>");
// document.writeln("Current Year: " + currentYear + "<br>");
// document.writeln("Birth Year: " + birthYear + "<br>");
// document.writeln("Your age is: " + age + "<br>");

// Q12

// var radius = 20;
// var circumference = 2 * Math.PI * radius;
// var area = Math.PI * Math.pow(radius, 2);
// document.writeln("<h1>The Geometrizer</h1><br>");
// document.writeln("Radius of a circle: " + radius + "<br>");
// document.writeln("The circumference is: " + circumference.toFixed(2) + "<br>");
// document.writeln("The area is: " + area.toFixed(2) + "<br>");


// Q13

// var favoriteSnack = "chocolate chip";
// var currentAge = 20;
// var maxAge = 80;
// var amountPerDay = 3;
// var totalSnacks = (maxAge - currentAge) * 365 * amountPerDay;
// document.writeln("<h1>The Lifetime Supply Calculator</h1><br>");
// document.writeln("Favorite Snack: " + favoriteSnack + "<br>");
// document.writeln("Current Age: " + currentAge + "<br>");
// document.writeln("Estimated Maximum Age: " + maxAge + "<br>");
// document.writeln("Amount of snacks per day: " + amountPerDay + "<br>");
// document.writeln("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge + "<br>");

///////////// chapter 6-9 /////////////

/////////math expressions ////////////

// Q1

// var a = 10;
// document.writeln("Result: <br>");
// document.writeln("The value of a is: " + a + "<br><br>");
// document.writeln("The value of ++a is: " + (++a) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");
// document.writeln("The value of a++ is: " + (a++) + "<br>");

// document.writeln("Now the value of a is: " + a + "<br><br>");
// document.writeln("The value of --a is: " + (--a) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");
// document.writeln("The value of a-- is: " + (a--) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");


// Q2

// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// document.writeln("a is: " + a + "<br>");
// document.writeln("b is: " + b + "<br>");
// document.writeln("result is: " + result + "<br>");


// Q3

// var name = prompt("Enter your name:");
// alert("Welcome, " + name + "!");


// Q5

// var subjects = [];
// for (var i = 0; i < 3; i++) {
//     var subject = prompt("Enter the name of subject " + (i + 1) + ":");
//     subjects.push(subject);
// }

// var totalMarks = 100;
// var marksObtained = [];
// for (var i = 0; i < 3; i++) {
//     var marks = parseInt(prompt("Enter marks obtained in " + subjects[i] + ":"));
//     marksObtained.push(marks);
// }

// document.writeln("<h1>Marks Sheet</h1><br>");
// document.writeln("Subject &nbsp;&nbsp; Total Marks &nbsp;&nbsp; Marks Obtained &nbsp;&nbsp; Percentage<br><br>");
// for (var i = 0; i < 3; i++) {
//     var percentage = (marksObtained[i] / totalMarks) * 100;
//     document.writeln(subjects[i] + " &nbsp;&nbsp; " + totalMarks + " &nbsp;&nbsp; " + marksObtained[i] + " &nbsp;&nbsp; " + percentage.toFixed(2) + "%<br>");
// }

// Q6
                           
// var totalMarks = 300;
// var marksObtained = 270;
// var percentage = (marksObtained / totalMarks) * 100;

// document.writeln("<h1>Marks Sheet</h1><br>");
// document.writeln("Total Marks: " + totalMarks + "<br>");
// document.writeln("Marks Obtained: " + marksObtained + "<br>");
// document.writeln("Percentage: " + percentage.toFixed(2) + "%<br>");

/////////chapter 9-11 ////////////

/////////user input and conditional statements//////////

// Q1
// var city = prompt("Enter the name of your city:");
// if (city.toLowerCase() === "karachi") {
//     alert("Welcome to the city of lights!");
// } else {
//     alert("Welcome to " + city + "!");
// }



// Q2
// var gender = prompt("Enter your gender (male/female):");
// if (gender.toLowerCase() === "male") {
//     alert("Good Morning Sir!");

// } else if (gender.toLowerCase() === "female") {
//     alert("Good Morning Ma'am!");
// } else {
//     alert("Good Morning!");
// }

// Q3
// var trafficColor = prompt("Enter the traffic signal color (red/yellow/green):");
// if (trafficColor.toLowerCase() === "red") {
//     alert("Must Stop!");
// } else if (trafficColor.toLowerCase() === "yellow") {
//     alert("Ready to move!");
// } else if (trafficColor.toLowerCase() === "green") {
//     alert("Move now!");
// } else {
//     alert("Invalid traffic signal color!");
// }


// Q4

// var fuel = parseFloat(prompt("Enter the remaining fuel in your car (in liters):"));
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car!");
// } else {
//     alert("You have enough fuel.");
// }


// Q5

// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// var c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");

// }
// if (c === 13) {
//     alert("condition 2 is true");
// }

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }

// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// 

// Q6

// var marksObtained = parseInt(prompt("Enter marks obtained in three subjects:"));
// var totalMarks = 300;
// var percentage = (marksObtained / totalMarks) * 100;
// var grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.writeln("<h1>Marks Sheet</h1><br>");
// document.writeln("Total Marks: " + totalMarks + "<br>");
// document.writeln("Marks Obtained: " + marksObtained + "<br>");
// document.writeln("Percentage: " + percentage.toFixed(2) + "%<br>");
// document.writeln("Grade: " + grade + "<br>");
// document.writeln("Remarks: " + remarks + "<br>");

// Q7

// var secretNumber = 7;
// var userGuess = parseInt(prompt("Guess the secret number (between 1 and 10):"));
// if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer.");
// } else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
//     alert("Close enough to the correct answer.");
// } else {
//     alert("Wrong guess. Try again!");
// }

// Q8

// var number = parseInt(prompt("Enter a number to check if it's divisible by 3:"));
// if (number % 3 === 0) {
//     alert(number + " is divisible by 3.");
// } else {
//     alert(number + " is not divisible by 3.");
// }

// Q9

// var number = parseInt(prompt("Enter a number to check if it's even or odd:"));
// if (number % 2 === 0) {
//     alert(number + " is an even number.");
// } else {
//     alert(number + " is an odd number.");
// }



// Q10

// var temperature = parseFloat(prompt("Enter the current temperature:"));
// if (temperature > 40) {
//     alert("It is too hot outside.");
// } else if (temperature > 30) {
//     alert("The Weather today is Normal.");
// } else if (temperature > 20) {
//     alert("Today’s Weather is cool.");
// } else if (temperature > 10) {
//     alert("OMG! Today’s weather is so Cool.");
// } else {
//     alert("It's very cold outside.");
// }


// Q11

// var firstNumber = parseFloat(prompt("Enter the first number:"));
// var secondNumber = parseFloat(prompt("Enter the second number:"));
// var operation = prompt("Enter the operation (+, -, *, /, %):");
// var result;
// if (operation === "+") {
//     result = firstNumber + secondNumber;
// } else if (operation === "-") {
//     result = firstNumber - secondNumber;
// } else if (operation === "*") {
//     result = firstNumber * secondNumber;
// } else if (operation === "/") {
//     result = firstNumber / secondNumber;
// } else if (operation === "%") {
//     result = firstNumber % secondNumber;
// } else {
//     alert("Invalid operation!");
// }
// if (result !== undefined) {
//     alert("The result of " + firstNumber + " " + operation + " " + secondNumber + " is: " + result);
//

 /////////chapter 12-13 ////////////

/////////if…else & else if statements, testing set of conditions//////////

// Q1

// var character = prompt("Enter a character:");
// if (character >= 'A' && character <= 'Z') {
//     console.log("The character is an uppercase letter.");
// } else if (character >= 'a' && character <= 'z') {
//    console.log("The character is a lowercase letter.");
// } else if (character >= '0' && character <= '9') {
//     console.log("The character is a digit.");
// } else {
//     console.log("The character is a special character.");
// }

// Q2

// var num1 = parseFloat(prompt("Enter the first number:"));
// var num2 = parseFloat(prompt("Enter the second number:"));
// if (num1 > num2) {
//     console.log(num1 + " is larger than " + num2);
// } else if (num2 > num1) {
//     console.log(num2 + " is larger than " + num1);
// } else {
//     console.log("Both numbers are equal.");
// }

// Q3

// var number = parseFloat(prompt("Enter a number:"));
// if (number > 0) {
//     console.log("The number is positive.");
// } else if (number < 0) {
//     console.log("The number is negative.");
// } else {
//     console.log("The number is zero.");
// }


// Q4

// var character = prompt("Enter a character:");
// if (character === 'a' || character === 'e' || character === 'i' || character === 'o' || character === 'u' ||
//     character === 'A' || character === 'E' || character === 'I' || character === 'O' || character === 'U') {
//     console.log("The character is a vowel.");
// } else {
//     console.log("The character is not a vowel.");
// }


// Q5

// var password = "secret123";
// var userInput = prompt("Enter your password:");
// if (userInput === "") {
//     alert("Please enter your password");
// } else if (userInput === password) {
//     alert("Correct! The password you entered matches the original password.");
// } else {
//     alert("Incorrect password.");
// }

// Q6

// var greeting;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }
// console.log(greeting);

// Q7

// var time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900 for 7 PM):"));
// if (time >= 0000 && time < 1200) {
//     alert("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     alert("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     alert("Good evening!");

// } else if (time >= 2100 && time <= 2359) {
//     alert("Good night!");
// } else {
//     alert("Invalid time entered!");
// }


///////////////chapter 14-16 ////////////

/////////arrays//////////

// Q1

// let studentNamesLiteral = [];

// Q2

// let studentNamesConstructor = new Array();

// Q3

// let stringArray = ["apple", "banana", "cherry"];

// Q4

// let numberArray = [1, 2, 3, 4, 5];

// Q5

// let booleanArray = [true, false, true];

// Q6

// let mixedArray = ["John", 25, true, "Doe", 30, false];

// Q7

// let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// document.writeln("<h1>Qualifications</h1><br>");
// for (let i = 0; i < qualifications.length; i++) {
//     document.writeln((i + 1) + ") " + qualifications[i] + "<br>");
// }


// Q8

// let studentNames = ["Michael", "John", "Tony"];
// let studentScores = [320, 230, 480];
// let totalMarks = 500;
// document.writeln("<h1>Student Scores</h1><br>");
// for (let i = 0; i < studentNames.length; i++) {
//     let percentage = (studentScores[i] / totalMarks) * 100;
//     document.writeln("Score of " + studentNames[i] + " is " + studentScores[i] + ". Percentage: " + percentage.toFixed(2) + "%<br>");
// }

// Q9

// let colorNames = ["Red", "Green", "Blue"];
// document.writeln("<h1>Color Names</h1><br>");
// document.writeln("Initial colors: " + colorNames.join(", ") + "<br><br>");
// let colorToAddStart = prompt("Enter a color to add at the beginning:");
// colorNames.unshift(colorToAddStart);
// document.writeln("After adding color at the beginning: " + colorNames.join(", ") + "<br><br>");
// let colorToAddEnd = prompt("Enter a color to add at the end:");
// colorNames.push(colorToAddEnd);
// document.writeln("After adding color at the end: " + colorNames.join(", ") + "<br><br>");
// colorNames.unshift("Purple", "Yellow");
// document.writeln("After adding two colors at the beginning: " + colorNames.join(", ") + "<br><br>");
// colorNames.shift();
// document.writeln("After deleting the first color: " + colorNames.join(", ") + "<br><br>");
// colorNames.pop();
// document.writeln("After deleting the last color: " + colorNames.join(", ") + "<br><br>");
// let indexToAdd = parseInt(prompt("Enter the index to add a color:"));
// let colorToAdd = prompt("Enter a color to add at index " + indexToAdd + ":");
// colorNames.splice(indexToAdd, 0, colorToAdd);
// document.writeln("After adding color at index " + indexToAdd + ": " + colorNames.join(", ") + "<br><br>");
// let indexToDelete = parseInt(prompt("Enter the index to delete a color:"));
// let numColorsToDelete = parseInt(prompt("Enter the number of colors to delete:"));
// colorNames.splice(indexToDelete, numColorsToDelete);
// document.writeln("After deleting color(s) from index " + indexToDelete + ": " + colorNames.join(", ") + "<br><br>");

// Q10

// let studentScores = [320, 230, 480, 120];
// document.writeln("<h1>Student Scores</h1><br>");
// document.writeln("Scores of students: " + studentScores.join(", ") + "<br><br>");
// studentScores.sort(function(a, b) { return a - b; });
// document.writeln("Ordered scores of students: " + studentScores.join(", ") + "<br><br>");

// Q11

// let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// document.writeln("<h1>Cities</h1><br>");
// document.writeln("Cities list: " + cities.join(", ") + "<br><br>");
// let selectedCities = cities.slice(2, 4);
// document.writeln("Selected cities list: " + selectedCities.join(", ") + "<br><br>");

// Q12

// let arr = ["This", "is", "my", "cat"]; 

// let sentence = arr.join(" ");
// document.writeln("<h1>Array to String</h1><br>");
// document.writeln("Array: " + arr.join(", ") + "<br><br>");
// document.writeln("String: " + sentence + "<br>");

// Q13

// let devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
// document.writeln("<h1>Devices</h1><br>");
// document.writeln("Devices: " + devices.join(", ") + "<br><br>");
// for (let i = 0; i < devices.length; i++) {
//     document.writeln("Out: " + devices[i] + "<br>");
// }

// Q14

// let devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
// document.writeln("<h1>Devices</h1><br>");
// document.writeln("Devices: " + devices.join(", ") + "<br><br>");
// for (let i = devices.length - 1; i >= 0; i--) {
//     document.writeln("Out: " + devices[i] + "<br>");
// }

// Q15

// let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
// document.writeln("<h1>Mobile Manufacturers</h1><br>");
// document.writeln("Manufacturers: " + manufacturers.join(", ") + "<br><br>");
// document.writeln("<select>");

// for (let i = 0; i < manufacturers.length; i++) {
//     document.writeln("<option value='" + manufacturers[i] + "'>" + manufacturers[i] + "</option>");
// }
// document.writeln("</select>");

/////////////////chapter 17-20 ////////////

/////////arrays and loops//////////

// Q1

// let multiDimensionalArray = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// Q2
// let matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];
// document.writeln("<h1>Matrix</h1><br>");
// for (let i = 0; i < matrix.length; i++) {
//     document.writeln(matrix[i].join(" ") + "<br>");
// }

// Q3

// for (let i = 1; i <= 10; i++) {
//     document.writeln(i + "<br>");
// }


// Q4

// let tableNumber = parseInt(prompt("Enter a number to show its multiplication table:"));

// let tableLength = parseInt(prompt("Enter the length of the multiplication table:"));

// document.writeln("<h1>Multiplication Table of " + tableNumber + "</h1><br>");

// for (let i = 1; i <= tableLength; i++) {
//     let result = tableNumber * i;
//     document.writeln(tableNumber + " x " + i + " = " + result + "<br>");
// }

// Q5

// let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// document.writeln("<h1>Fruits</h1><br>");
// document.writeln("Fruits: " + fruits.join(", ") + "<br><br>");
// for (let i = 0; i < fruits.length; i++) {
//     document.writeln("Element at index " + i + " is " + fruits[i] + "<br>");
// }

// Q6
// // a. Counting: 1 to 15
// document.write("<h3>Counting:</h3>");
// for (let i = 1; i <= 15; i++) {
//     document.write(i + (i < 15 ? ", " : ""));
// }

// // b. Reverse counting: 10 to 1
// document.write("<h3>Reverse counting:</h3>");
// for (let i = 10; i >= 1; i--) {
//     document.write(i + (i > 1 ? ", " : ""));
// }

// // c. Even: 0 to 20
// document.write("<h3>Even:</h3>");
// for (let i = 0; i <= 20; i += 2) {
//     document.write(i + (i < 20 ? ", " : ""));
// }

// // d. Odd: 1 to 19
// document.write("<h3>Odd:</h3>");
// for (let i = 1; i <= 19; i += 2) {
//     document.write(i + (i < 19 ? ", " : ""));
// }

// // e. Series: 2k to 20k
// document.write("<h3>Series:</h3>");
// for (let i = 2; i <= 20; i += 2) {
//     document.write(i + "k" + (i < 20 ? ", " : ""));
// }

// Q7

// let A = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
// let searchItem = userInput.toLowerCase();

// let isFound = false;
// let indexNumber;

// for (let i = 0; i < A.length; i++) {
//     if (A[i] === searchItem) {
//         isFound = true;
//         indexNumber = i;
//         break; // Item mil gaya toh loop mazeed chalane ki zaroorat nahi
//     }
// }
// if (isFound) {
//     document.write(userInput + " is <b>available</b> at index " + indexNumber + " in our bakery.");
// } else {
//     document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery.");
// }

// Q8

// let A = [24, 53, 78, 91, 12];
// document.writeln("Array: " + A.join(", ") + "<br><br>");
// let largest = A[0];
// for (let i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }
// document.writeln("The largest number is: " + largest);


// Q9

// let A = [24, 53, 78, 91, 12];
// document.writeln("Array: " + A.join(", ") + "<br><br>");
// let smallest = A[0];
// for (let i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }
// document.writeln("The smallest number is: " + smallest);

// Q10

// for (let i = 1; i <= 20; i++) {
//     document.writeln(i * 5 + ", ");
// }

///////////////////// END//////////////////////


