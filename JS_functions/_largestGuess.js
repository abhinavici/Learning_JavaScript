country=["Australia","Germany","United States of America","United Kingdom","Canada","France","Italy","Spain","Mexico","Brazil","India","China","Japan","Russia","SouthKorea","Netherlands","Sweden","Norway","Switzerland","Belgium"];

function largestGuess(array) {
    let largestElement = "";
    for (let i=0; i< array.length; i++){
        if (largestElement.length < array[i].length) {
            largestElement = array[i]
        } 
    }
    console.log("Longest country name is " + largestElement)

}

largestGuess(country);
