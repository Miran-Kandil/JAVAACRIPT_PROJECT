let printHello = () => {
    console.log("Hello, World!");
}

printHello();

let greet = (name) => {
    console.log("Hello " + name);
}
greet("Miran");


//arrow function with return value
let square = (num) => {
    return num * num;
}

let result = square(5);
console.log("The square of 5 is " + result);