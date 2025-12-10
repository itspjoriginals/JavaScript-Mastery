// Operators in JavaScript
// Operators are special symbols that perform operations on operands (values and variables).
// They can be categorized into several types:

// 1. Arithmetic Operators: Used to perform mathematical operations.
let a = 10;
let b = 5;
console.log("Addition:", a + b);          // 15
console.log("Subtraction:", a - b);       // 5
console.log("Multiplication:", a * b);    // 50
console.log("Division:", a / b);          // 2
console.log("Modulus:", a % b);           // 0
console.log("Exponentiation:", a ** b);   // 100000
// 2. Assignment Operators: Used to assign values to variables.
let c = 20;
c += 5;  // c = c + 5
console.log("c after += 5:", c); // 25
c -= 10; // c = c - 10
console.log("c after -= 10:", c); // 15
c *= 2;  // c = c * 2
console.log("c after *= 2:", c); // 30
c /= 3;  // c = c / 3
console.log("c after /= 3:", c); // 10
c %= 4;  // c = c % 4
console.log("c after %= 4:", c); // 2
// 3. Comparison Operators: Used to compare two values.
console.log("a == b:", a == b);   // false
console.log("a != b:", a != b);   // true
console.log("a === b:", a === b); // false
console.log("a !== b:", a !== b); // true
console.log("a > b:", a > b);     // true
console.log("a < b:", a < b);     // false
console.log("a >= b:", a >= b);   // true
console.log("a <= b:", a <= b);  // false
// 4. Logical Operators: Used to combine multiple conditions.
let x = true;
let y = false;
console.log("x && y:", x && y); // false
console.log("x || y:", x || y); // true
console.log("!x:", !x);         // false
console.log("!y:", !y);         // true
// 5. Ternary Operator: A shorthand for an if-else statement.
let age = 18;
let canVote = (age >= 18) ? "Yes" : "No";
console.log("Can vote:", canVote); // Yes
// 6. Typeof Operator: Used to determine the type of a variable or value.
console.log("Type of a:", typeof a);           // number
console.log("Type of x:", typeof x);           // boolean
console.log("Type of 'Hello':", typeof "Hello");
// string
console.log("Type of {}:", typeof {});         // object
console.log("Type of []:", typeof []);         // object
console.log("Type of function():", typeof function(){}); // function
console.log("Hello, JavaScript Operators!");

//8. Spread and Rest Operators
// Spread Operator: Expands an iterable (like an array) into individual elements.
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5, 6]; // [1, 2, 3, 4, 5, 6]
console.log("Array after spread operator:", arr2);
// Rest Operator: Collects multiple elements into an array.
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log("Sum using rest operator:", sum(1, 2, 3, 4, 5)); // 15
//9. Bitwise Operators
let p = 5;  // 0101 in binary
let q = 3;  // 0011 in binary
console.log("Bitwise AND (p & q):", p & q); // 1 (0001)
console.log("Bitwise OR (p | q):", p | q);  // 7 (0111)
console.log("Bitwise XOR (p ^ q):", p ^ q); // 6 (0110)
console.log("Bitwise NOT (~p):", ~p);       // -6 (inverts bits)
console.log("Left Shift (p << 1):", p << 1); // 10 (1010)
console.log("Right Shift (p >> 1):", p >> 1); // 2 (0010)
console.log("Unsigned Right Shift (p >>> 1):", p >>> 1); // 2 (0010)
//10. Nullish Coalescing Operator
let val1 = null;
let val2 = val1 ?? "Default Value";
console.log("Nullish Coalescing Operator:", val2); // Default Value
let val3 = "Hello";
let val4 = val3 ?? "Default Value";
console.log("Nullish Coalescing Operator:", val4); // Hello
