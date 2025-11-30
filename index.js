const prompt = require("prompt-sync")();

let tasks = [];


function addTask(task)
{
    
    tasks.push(task);
    console.log("Task added: "+ task);
}
function removetask(index)
{
    index = Number(index);
    if (index>=1 && index<=tasks.length)
    {
        let remove = tasks.splice(index-1,1);
        console.log("Task removed: " + remove);
    }
    else
    {
        console.log("Index not found");
    }

}
function displaytask()
{
    if (tasks.length === 0) {
        console.log("List is empty.");
    }
    else{
        console.log("To-Do List:");
        for (let i=0; i<tasks.length; i++)
        {
        console.log((i+1) + " : " + tasks[i]);
        }  
}
}
function cleartask()
{
    tasks=[];
    console.log("All task cleared");
}

while (true)
{
    console.log("Commands: add | remove | view | clear | exit");
    let command = prompt("Enter a command: ").toLowerCase();

    if (command === "add")
    {
        let t = prompt("Enter task to add: ");
        addTask(t);
    }
    else if (command === "remove") {
        let i = prompt("Enter task number to remove: ");
        removetask(i);
    }
    else if (command === "view") {
        displaytask();
    }
    else if (command === "clear") {
        cleartask();
    }
    else if (command === "exit") {
        console.log("Exiting program...");
        break;
    }
    else {
        console.log("Invalid command. Try again.");
    }


}



