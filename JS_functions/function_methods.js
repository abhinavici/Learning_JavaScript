//Actions(functions) that can be performed on an object.

const calculator = {
    add: function(a,b){
        return a+b;
    },
    sub: function(a,b){
        return a-b;
    },
    mul: function(a,b){
        return a*b;
    }
}

//To run these use,
//calculator.add(1,2)
//calculator.sub(3,2)
//calculator.mul(3,2)

console.log("You can do.... \ncalculator.add(1,2)\ncalculator.sub(3,2)\ncalculator.mul(3,2)\n");

//Methods (Shorthand)
const calculate = {
    sum(a,b){
        return a+b;
    },
    diff(a,b){
        return a-b;
    },
    prod(a,b){
        return a*b;
    }
}
console.log("You can also do.... \ncalculate.sum(1,2)\ncalculate.diff(3,2)\ncalculate.prod(3,2)\n");