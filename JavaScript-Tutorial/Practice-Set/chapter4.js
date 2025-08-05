//Q------1

console.log("har\"".length)


//Q-------2 
let sentence = "the quick brown fox is jumped over the dog"
let word = "fox"
console.log(sentence.includes(word))
console.log(`the word  "${word}" ${sentence.includes(word) ? 'is' : 'is not' } in the sentence`)


//Q-------3

let name = "Mohit"
console.log(name.toLowerCase())



//Q-------4

let str = "Please give Rs. 1000"
let amount = Number.parseInt(str.slice(16))
console.log(amount)
console.log(typeof amount)



//Q--------5

let x = "Mohit"
x[2] = n // strings are immutable that's why we can't change it.
console.log(x)