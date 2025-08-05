let num = [2, 4, 6, 2, 4, 3, 8, 6, 9]
//prints till the length of array 
for(let i=0; i<num.length ; i++){
    console.log(num[i]) 
}


//forEach loop
num.forEach((element) => {
    console.log(element * element)
})


//Array.from function
let naam = "Mohit"
let arr = Array.from(naam) 
console.log(arr)


// for....of loop
for(let i of num ) {
    console.log(i)
}

// works as for...of loop
for( let i in num){
    console.log(num[i])
}


//for....in loop  // it tells us about the position/keys of each element 
for( let i in num){
    console.log(i)
}


//map function
let aray = [2,5,8,5,9]
let k = aray.map((value, index, array) =>{
    console.log(value, index, array )
    return value + 1
})
console.log(k)



//filter function
let arr2 = [2,6,4, 3, 8]
let a1 = arr2.filter((a) => {
    return a>6
})
console.log(a1)



//reduce method
let arr1 = [2,5,3,7,2,8,9]
let a2 = arr1.reduce((h1, h2) => {
    return h1 + h2
})
console.log(a2)