// Q----1 

const marks = {
    harry : 98,
    rohan : 70,
    aakash : 31,
    lovely : 99,
    mohit : 100
}

for(let i = 0; i<Object.keys(marks).length; i++) {
    console.log("The marks of " + Object.keys(marks)[i] + " are " + Object.values(marks)[i]);
}


// Q----2 

for(let a in marks) {
    console.log( a + " : " + marks[a] );
}



//Q----3

// let n = 20;
// let i 
// while(i != n ) {
    // console.log("try again");
    // i = prompt("Enter a number");
// }
// console.log("You have entered a correct number");



//Q-----4

const mean = (j, k, l, m) => {
    return (j + k+ l+ m)/4 ;
}
console.log("Mean of a, b, c, d are ", mean(4, 5, 6, 7));

