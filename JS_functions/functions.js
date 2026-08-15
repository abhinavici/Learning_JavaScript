console.log("We have functions greet(), sum(), and avg() defined in this file.");
function greet(name) {
    console.log(name + ", you are mindblowing, extraordinary, and amazing!");
    return "Hello, " + name + "!";
}

function sum(a, b) {
    console.log("The sum of " + a + " and " + b + " is: " + (a + b));
    return a + b;
}

function avg(a, b, c) {
    console.log("The average of " + a + ", " + b + ", and " + c + " is: " + ((a + b + c) / 3));
    return (a + b + c) / 3;
}

//Function expressions
console.log("We have function expressions sumExpression() and avgExpression() defined in this file.");
const sumExpression = function(a, b) {
    console.log("The sum of " + a + " and " + b + " is: " + (a + b));
    return a + b;
}

const avgExpression = function(a, b, c) {
    console.log("The average of " + a + ", " + b + ", and " + c + " is: " + ((a + b + c) / 3));
    return (a + b + c) / 3;
}
