let age =19;
switch (true) {
    case (age == 18):
        console.log("Youe are eligible for voting");
        break;
    case (age > 18):
        console.log("Youe are eligible for voting");    
        break;
    default:
        console.log("Youe are not eligible for voting");
        break;    
}   

let day = 8;
switch (day) {
    case 1:
        case 8:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday"); 
        break;
    case 3:
        console.log("Wednesday"); 
        break;  
    case 4:
        console.log("Thursday"); 
        break;
    case 5:
        console.log("Friday"); 
        break;
    case 6:
        console.log("Saturday"); 
        break;
    case 7:
        console.log("Sunday"); 
        break;
    default:
        console.log("Invalid day");
        break;    
}