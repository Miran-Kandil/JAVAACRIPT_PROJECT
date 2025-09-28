let str = "Hello World";
let numberOfVowels = 0;

for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u' ||
        char == 'A' || char == 'E' || char == 'I' || char == 'O' || char == 'U') {
        console.log("Vowel: " + char);
        numberOfVowels++;
       
    }   
    
}
console.log("Total number of vowels: " + numberOfVowels);

//using swithch case
let str2 = "Hello World";
let numberOfVowels2 = 0;    

for (let j = 0; j < str2.length; j++) {
    let char2 = str2[j];
    switch (char2) {
        case 'a':       
        case 'e':       
        case 'i':       
        case 'o':       
        case 'u':
        case 'A':       
        case 'E':       
        case 'I':
        case 'O':
        case 'U':
            console.log("Vowel: " + char2);
            numberOfVowels2++;
            break;
        default:
            break;
    }   
}
console.log("Total number of vowels using switch case: " + numberOfVowels2);


//using inbuild function
let str3 = "Hello World";
let arrFromString = str3.split("");
let numberOfVowels3 = 0;    
arrFromString.forEach(char3 => {
    switch (char3) {
        case 'a':       
        case 'e':
        case 'i':
        case 'o':
        case 'u':
        case 'A':   
        case 'E':
        case 'I':
        case 'O':       
        case 'U':
            console.log("Vowel: " + char3);
            numberOfVowels3++;
            break;  
        default:
            break;
    }
});
console.log("Total number of vowels using inbuild function: " + numberOfVowels3);
