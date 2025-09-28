
let num=13;


let i =1;
while (i<=10){
    console.log(num *i);
    i++
}

console.log("End of Loop");

for (let j=1; j<=10; j++){
    console.log(num *j);
}

let num3 = 42043;
let sum= 0;
sum = sum + num3[0];
sum = sum + num3[1];
sum = sum + num3[2];
sum = sum + num3[3];
sum = sum + num3[4];

console.log("Sum of digits: " + sum);

//do sum of all digits of a number using loop
let num4 = 42043;
let sum2=0;
let numString = num4.toString();        
for (let k=0; k<numString.length; k++){
    sum2 = sum2 + parseInt(numString[k]);
}
console.log("Sum of digits using for loop: " + sum2);

//do sum of all digits of a number using while loop
let num5 = 42043;
let sum3=0;
let numString2 = num5.toString();  
let m=0;        
while (m<numString2.length){
    sum3 = sum3 + parseInt(numString2[m]);
    m++;
}
console.log("Sum of digits using while loop: " + sum3);

let x = Math.floor(43839 / 10);
console.log(x);

//print all names in an array using loop
let arrString = ["Miran", "John", "Doe"];

for  (let name of arrString){
    console.log(name);
}

//using forEach
arrString.forEach(names => console.log(names));