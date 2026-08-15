let age = 13
console.log("Before my 'if' statement")

if(age>=18) {
    console.log("You can vote!!!")
}
if(age<18) {
    console.log("You cannot vote...!!")
}
   

console.log("After m 'if' statement")

//else If Statement
let marks=25
if (marks>90) {
    console.log("A+")
}
else if (marks>80) {
    console.log("A")
}
else if (70<marks) {
    console.log("B+")
}
else if (33<marks) {
    console.log("B")
}
//else statement
else {
    console.log("Fail")


}
//Nested If else 
let score = 85
if (score>=33) {
    console.log("pass")
    if (score>80) {
        console.log("Outstanding")
    }
    else {
        console.log("Good")
    }
}
else {
    console.log("Better Luck Next Time")
}



