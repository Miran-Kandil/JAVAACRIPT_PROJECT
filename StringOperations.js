let fName = "John";
let lName = "Doe";
let fullName = fName + " " + lName;
console.log("Full Name: " + fName + " " + lName);
console.log("Full mame lenght: " + (fullName.length));
console.log("First char of full name: " + fullName[0]);
console.log("Last char of full name: " + fullName.charAt(0));

let stringLenght = fullName.length;
console.log("Last char of full name: " + fullName.charAt(stringLenght - 1));
console.log("Index of char 'D': " + fullName.indexOf('D'));

console.log("Full name in upper case: " + fullName.toUpperCase());
console.log("Full name in lower case: " + fullName.toLowerCase());