let initial,max;
initial = Number(prompt("Enter the range of number, start"));
max = Number(prompt("Enter Upper limit"));

// while(true){
//     let random = Math.floor((Math.random()*max + 1))
//     if ( random < initial ){
//         continue;
//     }
//     else {
//         console.log("The random number is " + random);
//         break;
//     }
// }

let random = Math.floor(Math.random()*(max - initial ) + 1 + initial);

for (let i=0; i<10; i++){
    random = Math.floor(Math.random()*(max - initial ) + 1 + initial);
    console.log("The random number between " + initial + " and " + max + " is \n" + random);
}

console.log("The random number between " + initial + " and " + max + " is \n" + random);