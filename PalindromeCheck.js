let str1 = "madam";
let str2 = str1.split().reverse();
console.log(str2);

switch(true){
    case (str1==str2):
        console.log("It is a palindrome");
        break;  

    default:
        console.log("It is not a palindrome");  
        break;
}