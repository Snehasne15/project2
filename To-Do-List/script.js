let tasks = [];

function addTask(){

let task = document.getElementById("taskInput").value;

if(task===""){
alert("Enter task");
return;
}

tasks.push(task);

showTasks();

document.getElementById("taskInput").value="";
}

function showTasks(){

let list = document.getElementById("taskList");

list.innerHTML="";

for(let i=0;i<tasks.length;i++){

let li=document.createElement("li");

li.innerHTML=tasks[i] + 
" <button onclick='deleteTask("+i+")'>Delete</button>";

list.appendChild(li);

}

}

function deleteTask(index){

tasks.splice(index,1);

showTasks();

}