let max = prompt("Enter the max number");
alert("Entered max number is " + max);
console.log("Entered max number is " + max);

const random = Math.floor(Math.random() * max) + 1;

let guess = prompt("Guess the number!!");

while(true) {
    if (guess == "quit" || guess === null) {
        alert("Thanks for playing the game!")
        break ;
    }
    console.log("Your guess was " + guess);

    // Check if the guess is a valid number
    if (isNaN(guess)) {
        guess = prompt("Please enter a valid number");
        continue;
    }

    //Compare the guess with the random number
    if (guess === random) {
        alert("congrats your guess was right, Random number was " + random);
        console.log("congrats your guess was right, Random number was " + random);
        break;
    }
    else if (guess > random) {
        console.log("Your guess is too high, try again!");
        guess = prompt("Your guess is too high, try again!");
    }
    else if (guess < random) {
        console.log("Your guess is too low, try again!");
        guess = prompt("Your guess is too low, try again!");
    }
};
