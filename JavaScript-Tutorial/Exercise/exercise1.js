let a = 50
let guess
let guesses = 100
for( let i=1; i<=guesses; i++ ){
guess = prompt("Enter a number between 1 and 100 :")
guess = Number(guess)

if(guess === a){
    console.log("🎉 Correct! You entered the number in " + i + " attempts.")
    let score = 100-i
    console.log("Your score is: " + score)
    break
}
else if(guess < a){
    console.log(" 🔻 Too low your number is smaller than a :", i)
}
else if(guess > a){
    console.log("🔺 Too high! number is greater than a :", i)
}
else {
    console.log("❌ Invalid input. Please enter a valid number.");
      }

       if (i === guesses) {
        console.log("😢 You've reached the maximum number of guesses. The correct number was: " + a);
      }
      
}
