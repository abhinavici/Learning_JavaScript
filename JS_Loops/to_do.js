const todo = [];

while (true) {
  let task = prompt("Enter a task (list, delete, update) or 'exit' to quit:");
  if (task === "exit") {
    break;
  }
  if (task !== "list" && task !== "delete" && task !== "update") {
    todo.push(task);
    console.log("Task added.");
//   if (task == "add") {
//     let newTask = prompt("Enter a new task:");

//     todo.push(newTask);
//     console.log("Task added.");
//   }
  if (task === "list") {
    console.log("To-Do List:");
    for (let i = 0; i < todo.length; i++) {
      console.log( i, todo[i]);
    }
  }
  if (task === "delete") {
    let index = prompt("Enter the index of the task to delete:");
    if (index >= 0 && index < todo.length) {
      todo.splice(index, 1);
      console.log("Task deleted.");
    } else {
      console.log("Invalid index.");
    }
  }
  if (task === "update") {
    let index = prompt("Enter the index of the task to update:");
    if (index >= 0 && index < todo.length) {
      let newTask = prompt("Enter the updated task:");
      todo[index] = newTask;
      console.log("Task updated.");
    } else {
      console.log("Invalid index.");
    }
  }
}