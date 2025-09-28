let str1 ="Clea world Green World";
let str2 = "";

for (let i = str1.length - 1; i >= 0; i--) {
    //let char = str1[i];
    str2 = str2 + str1[i];
}
console.log("Reversed String: " + str2);


//using while loop
let i = str1.length - 1;
while (i >= 0) {
    str2 = str2 + str1[i];
    i--;
}
console.log("Reversed String using while loop: " + str2);

//using inbuild function
let str3 = str1.split("");
str3 = str3.reverse();
str3 = str3.join("");
console.log("Reversed String using inbuild function: " + str3);
