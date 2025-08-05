// Q1-- add a new number to the array and take number from user.

// let arr1 = [2, 6, 8, 4, 9, 5]
// let num = prompt("Enter the Number")
// num = Number.parseInt(num)
// arr1.push(num)
// console.log(arr1)


//Q2-- keep adding numbers to the array until 0 is added to the array

// let arr2 = [2, 6, 8, 4, 9, 5]
// let num1;
// do {
//   num1 = prompt("Enter the Number")
//   num1 = Number.parseInt(num1)
//   arr2.push(num1)
// } while(num1 != 0)
//     console.log(arr2)



//Q3-- filter for numbers divisible by 10 from an given array

let arr3 = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]
let b = arr3.filter((d) =>{
    return d%10==0
})
console.log(b)


//Q4-- Create an array of square of given numbers using forEach
let arr4 = [2, 4, 6, 8, 10]
arr4.forEach((element) => {
  console.log(element * element)
});



//Q4-- Create an array of square of given numbers using map()
let arr5 = [2, 4, 6, 8, 10]
let c = arr5.map((s) => {
     return s*s
});
console.log(c)



// use reduce to calculate the factorial of a given number from an array of first natural numbers
let arr6 = [1, 2, 3, 4, 5]
let d = arr6.reduce((m1, m2) => {
    return m1*m2
})
console.log(d)