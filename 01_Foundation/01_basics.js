// Foundation First Video Programming 101

// Printing string
console.log("Helllo World!");
// Printing boolean
console.log(true);
// Printing literal
console.log(1);

// Storing values in a variable
const a = 10;
const b = 20;
const sum = a + b;
const multiply = a * b;
const difference = a - b;

// Printing the variables
console.log(sum);
console.log(multiply);
console.log(difference);

let x = 20;
console.log(x); //20
x=30;
console.log(x); //30

let firstName = "Akash";
let lastName = "Naik";
let fullName = firstName + " " + lastName;
console.log(fullName);

// Arrays
let array = [10,20,30,40,50];
let arraySum = array[0] + array[4];
console.log(array[0]);
console.log(array[1]);
console.log(array[2]);
console.log(array[3]);
console.log(array[4]);
console.log(arraySum);

// Array of Strings
let arrayStr = ["Akash", "Deepak", "Sujata", "Bhoomika"];
console.log(arrayStr);

// Mixed array
let mixedArray = ["Virat", 18, "Kohli"];
console.log(mixedArray);

// array of array [2D Array]
let array2d = ["Rohit", [45]]
console.log(array2d[1][0]);

// Objects [key - value pair]
let obj = {
    firstName : "Akash",
    lastName : "Naik",
    location : "Dandeli",
    a : 10,
    isFollowed : true,
    marks : [100,100,100],
};

console.log(obj.marks);
console.log(obj.firstName + obj.lastName);
console.log(obj.location);