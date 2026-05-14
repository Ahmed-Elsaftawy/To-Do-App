const taskInput = document.querySelector(".add-task input");
const subBtn = document.querySelector(".add-task button");
const taskContainer = document.querySelector(".tasks");

let arrayOfTasks = [];


//check if there aree etasks in localStoreate 
if (window.localStorage.getItem("tasks")) {
    arrayOfTasks = JSON.parse(window.localStorage.getItem("tasks"));
}


getLocalStorageData()



subBtn.addEventListener("click", (e) => {
    if (taskInput.value.trim() != "") {
        addTaskTOArray();
    }


});

//remov the task 
function removeTask(removeIcon) {
    removeIcon.addEventListener("click", () => {
        removeIcon.parentElement.parentElement.remove();
        deleteFromLocalStorage(removeIcon.parentElement.parentElement.id);
    })
}

//edit the task 
function editTask(editIcon) {
    editIcon.addEventListener("click", () => {
        editLocaclStorage(editIcon.parentElement.parentElement.id)
        editIcon.parentElement.parentElement.classList.toggle("done");
    })
}

function addTaskTOArray() {
    const task = {
        id: Date.now(),
        title: taskInput.value,
        completed: false,
    };
    // push task to the array
    arrayOfTasks.push(task);
    taskInput.value = ""
    // add task to the page 
    addTaskToPage(arrayOfTasks)
    //add task to the local storage
    setLocalstorage(arrayOfTasks);
}


function addTaskToPage(arrayOfTasks) {
    taskContainer.innerHTML = "";
    arrayOfTasks.forEach((task) => {

        //generete task div
        const taskDiv = document.createElement("div");
        taskDiv.textContent = task.title;

        taskDiv.className = "task";
        //check if the task is completed
        if (task.completed) {
            taskDiv.className = "task done"
        }
        taskDiv.id = task.id;
        console.log(taskDiv);
        //generate btns div
        const btnsDiv = document.createElement("div");
        btnsDiv.className = "btns";
        //generate Icons
        const removeIcon = document.createElement("i");
        removeIcon.className = "fa-solid fa-delete-left"
        const editIcon = document.createElement("i");
        editIcon.className = "fa-solid fa-check-double";
        btnsDiv.appendChild(editIcon);
        btnsDiv.appendChild(removeIcon)
        taskDiv.appendChild(btnsDiv)
        taskContainer.appendChild(taskDiv)
        removeTask(removeIcon)
        editTask(editIcon)
    })
}



function setLocalstorage(arrayOfTasks) {
    window.localStorage.setItem("tasks", JSON.stringify(arrayOfTasks));

}


function getLocalStorageData() {
    let data = window.localStorage.getItem('tasks');
    if (data) {
        let tasks = JSON.parse(data);
        addTaskToPage(tasks)
    }
}




function deleteFromLocalStorage(taskId) {
    arrayOfTasks = arrayOfTasks.filter((task) => task.id != taskId);

    setLocalstorage(arrayOfTasks)
}


//edit localStorge 
function editLocaclStorage(taskId) {
    arrayOfTasks.forEach(task => {
        if (taskId == task.id) {
            task.completed == false ? task.completed = true : task.completed = false;
        }
    })
    setLocalstorage(arrayOfTasks)
}