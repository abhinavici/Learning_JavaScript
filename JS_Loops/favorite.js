let favmovie = "Spiderman"

let movie = prompt("Guess my favorite movie!");

while (true) {
    if (movie === favmovie || movie === "spiderman" || movie === "SPIDERMAN") {
        alert("You got it right!");
        break;
    }

    let will = prompt("Wrong! You wanna try again? (yes/no)");
    if (will === "no"|| will === "No") {
        alert("Okay, maybe next time!");
        break;
    }
    else {
    movie = prompt("Try again!");
    }
}
