//Explain Variables in JavaScript
// Variables are used to store data values. In JavaScript, you can declare a variable using var, let, or const.

// Explain var, let, and const
// var: Declares a variable, optionally initializing it to a value. It has function scope.
// let: Declares a block-scoped local variable, optionally initializing it to a value.
// const: Declares a block-scoped variable that cannot be reassigned after its initial assignment.

var name = "Alice"; // Using var
let age = 25;      // Using let
const country = "USA"; // Using const

console.log("Name:", name);
console.log("Age:", age);
console.log("Country:", country);

// Explain Data Types in JavaScript
// JavaScript has 7 primitive data types including:
// 1. Number: Represents both integer and floating-point numbers.
// 2. String: Represents a sequence of characters.  
// 3. Boolean: Represents true or false values.
// 4. BigInt: Represents integers with arbitrary precision.
// 5. Undefined: A variable that has been declared but not assigned a value.
// 6. Null: Represents the intentional absence of any object value.
// 7. Symbol: Represents a unique identifier.

let score = 100;               // Number
let playerName = "Bob";        // String
let isActive = true;          // Boolean
let bigNumber = 9007199254740991n; // BigInt
let notDefined;               // Undefined
let emptyValue = null;        // Null
let uniqueId = Symbol("id");  // Symbol

console.log("Score:", score);
console.log("Player Name:", playerName);
console.log("Is Active:", isActive);
console.log("Big Number:", bigNumber);
console.log("Not Defined:", notDefined);
console.log("Empty Value:", emptyValue);
console.log("Unique ID:", uniqueId);


// Non-primitive data types include Objects, Arrays, and Functions.
// Object: A collection of properties, where each property is a key-value pair.
// Array: A special type of object used to store ordered collections of values.
// Function: A block of code designed to perform a particular task.
let person = {               // Object
    firstName: "John",
    lastName: "Doe",
    age: 30
};
let colors = ["Red", "Green", "Blue"]; // Array
function greet() {           // Function
    console.log("Hello, World!");
}

console.log("Person:", person);
console.log("Colors:", colors);
greet();
console.log("Hello, JavaScript Variables and Data Types!");

