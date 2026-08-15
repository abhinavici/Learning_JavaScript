let students = ["John", "Jane", "Jim", "Jill", "Jack", "Jenny", "Joe", "Jasmine"];

console.log(students);

console.log(students[0]);//accessing the first element of the array
console.log(students[students.length - 1]);//accessing the last element of the array
console.log(students.length);//length of the array

console.log(students[0].length);//length of the first element of the array

//Methods
//push() - adds an element to the end of the array
students.push("Jerry");
console.log(students);

//pop() - removes the last element of the array
students.pop();
console.log(students);

//unshift() - adds an element to the beginning of the array
students.unshift("Jared");
console.log(students);

//shift() - removes the first element of the array
students.shift();
console.log(students);

//indexOf() - returns the index of the first occurrence of a specified value in an array
console.log(students.indexOf("Jim"));

//includes() - checks if an array contains a specified value
console.log(students.includes("Jill"));

//concat() - merges two or more arrays
let newStudents = ["Jake", "Julia"];
let allStudents = students.concat(newStudents);
console.log(allStudents);

//reverse() - reverses the order of the elements in an array
allStudents.reverse();
console.log(allStudents);

//slice() - returns a shallow copy of a portion of an array into a new array object
let slicedStudents = allStudents.slice(2, 5);
console.log(slicedStudents);

//splice() - changes the contents of an array by removing or replacing existing elements and/or adding new elements
allStudents.splice(2, 2, "Jordan", "Jocelyn");
console.log(allStudents);

//sort() - sorts the elements of an array in place and returns the sorted array
allStudents.sort();
console.log(allStudents);