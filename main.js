let tasksArray = JSON.parse(localStorage.getItem("mytasks")) || [
    {
        title : "reading a book",
        date : "10/10/2010",
        isDone : true,
    },
    {
        title : "training",
        date : "10/10/2010",
        isDone : false,
    },
    {
        title : "ride a car",
        date : "10/10/2010",
        isDone : true,
    },
]

//////afichage des task from the array/////////
function affichageTasks () {
    let tasksdiv = document.getElementById("tasks");
    let index = 0;
    tasksdiv.innerHTML = "";
    for (task of tasksArray) {
        tasksdiv.innerHTML += `
            <div class="task ${task.isDone ? 'done' : ""}">
                <div style="width: 95%; display: flex; justify-content: space-between; align-items: center; padding: .5rem;">
                    <div class="task-info">
                        <h2>${task.title}</h2>
                        <div>
                        <span><i class="fa-regular fa-calendar"></i>${task.date}</span>
                </div>
            </div>
                            <div class="task-icons" style="display: flex; gap: .6rem; color: white;">
                                <button onclick="delettask(${index})" style="background-color: rgb(114, 0, 0);color: white;" class="circular"><i class="fa-solid fa-trash" ></i></button>
                                ${task.isDone ? `<button onclick="complettask(${index})" class="circular"  style=" background-color: rgb(0, 150, 30); color: white;"><i class="fa-solid fa-circle-check"></i></button>`:
                                    `<button onclick="complettask(${index})" class="circular"  style=" background-color: rgb(114, 0, 0); color: white;"><i class="fa-solid fa-circle-xmark"></i></button>`
                                }
                                <button onclick="updatetask(${index})" class="circular" style=" background-color: rgba(0, 16, 197, .692); color: white;" ><i  class="fa-solid fa-pencil" ></i></button>
                            </div>
                        </div>
                    </div>
        `;
        index++;
    }
}

affichageTasks();

let addbutton = document.getElementById("btn1");

addbutton.addEventListener("click",function () {
    let tasktitle = prompt("the title of your task : ");
    let now = new Date()
    let day = now.getDate();
    let year =now.getFullYear();
    let month = now.getMonth()+1;
    let newtask = {
        title : tasktitle,
        date : `${day}/${month}/${year}`,
        isDone : true,
    }
    tasksArray.push(newtask);
    localStorage.setItem("mytasks",JSON.stringify(tasksArray))
    affichageTasks();
})

function delettask(index) {
    let result = confirm(`are you sure you want to delet:${tasksArray[index].title}` ) 
    if (result) {
        tasksArray.splice(index,1);
        JSON.stringify(tasksArray);
        affichageTasks();
    }
}

function updatetask(index) {
    let newvalue = prompt("entrer the new value",`${tasksArray[index].title}`);
    let task = tasksArray[index];
    task.title = newvalue;
    JSON.stringify(tasksArray);
    affichageTasks();
}

function complettask(index) {
    let task = tasksArray[index];
    task.isDone = !task.isDone;
    localStorage.setItem("mytasks",stringify(tasksArray));
    affichageTasks();
}