// Synchronous programming example
let a = prompt("What's your name?");
let b = prompt("What's your age?");
let c = prompt("What's your favorite color?");
console.log(a + " is " + b + " years old and likes " + c + ".");

// Asynchronous programming example using callbacks
setTimeout(function() {
    console.log("This message is displayed after 2 seconds.");
}, 2000);