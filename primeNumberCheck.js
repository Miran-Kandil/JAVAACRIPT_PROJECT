//check if a number is prime or not
let number = 7;
let isPrime = true;
if (number <= 1) {
    isPrime = false;
}   
for (let i = 2; i <= number-1; i++) {
    if (number % i == 0) {
        isPrime = false;
        break;
    }   
}
if (isPrime) {
    console.log(number + " is a prime number");
} else {
    console.log(number + " is not a prime number");
}   
