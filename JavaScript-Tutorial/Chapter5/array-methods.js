let n = [2, 4, 7, 3, 9]
let x = [2, 5, 6, 7]

console.log(n.toString(), typeof n) // Converts an array to string

console.log(n.join("-"), n) // Joins all the array elements using a seperator

console.log(n.pop(), n) // Removes last element

console.log(n.push(5), n) // Adds a new element at the end 

console.log(n.shift(), n) //  Removes First element

console.log(n.unshift(6), n) // Adds a new element at the begininng

console.log(n.concat(x)) // joins two arrays

delete n[2];
console.log(n) // delete an array 

n.sort();
console.log(n) // sort an array

//order array with compare function
const order = (a, b) => {
    return b-a
}
let j = [2, 74, 35, 94, 266]
j.sort(order)
console.log(j)


//splice
let num = [1, 3, 56, 78]
let deletedvalues = num.splice(2, 1, 22, 33)
console.log(num)
console.log(deletedvalues)

//slice
let d = num.splice(2)
console.log(d)
console.log(num)
