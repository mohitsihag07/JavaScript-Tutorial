 //Q--1

 let age = 20; 
 if(age=>10 && age<=20){
     console.log("Age is valid")
 }
 else{
     console.log("Invalid Age")
 }



//Q--2

let a = 1;
switch(a){
    case 1:
        console.log("the number is 1");
        break
    
    case 2:
        console.log("the number is 2");
        break

        case 3:
        console.log("the number is 3");
        break
    
    case 4:
        console.log("the number is 4");
        break

    default:
        console.log("Invalid Number")    
}


//Q--3

let x = 3312
if( x%2==0 && x%3==0){
   console.log("Number is Divisible by 2 and 3")
}
else{
    console.log("Number is not divisible by 2 and 3")
}



// Q---4

let umar = 14;
console.log("umar is", (umar<18? "not valid for driving": "valid for driving"))