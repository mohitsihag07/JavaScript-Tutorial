const array = [2, 4, 7, 8, 9]
//changing the value of array
array[3] = 10

//accessing array
console.log(array)

//accessing each element one by one of an array
console.log(array[0])
console.log(array[1])
console.log(array[2])
console.log(array[3])
console.log(array[4])

//finding the length of array
console.log("The lenth of the array is ",array.length)

//type of array
console.log(typeof array)




//Quick Quize --- run the array program using for loop

for(let i=0; i< array.length ; i++) {
    console.log(array[i])
}