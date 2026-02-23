let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
displayTasks();

function addTask() {
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let dueDate = document.getElementById("dueDate").value;

    if (title === "" || dueDate === "") {
        alert("Please fill title and due date");
        return;
    }

    let task = {
        title: title,
        description: description,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    displayTasks();
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        taskList.innerHTML += `
        <div class="task" style="border-left:${isNearDeadline(task.dueDate) ? '5px solid red' : 'none'}">

                <h3 style="text-decoration:${task.completed ? 'line-through' : 'none'}">
                    ${task.title}
                </h3>
                <p>${task.description}</p>
                <p>Due: ${task.dueDate}</p>

                <button onclick="toggleComplete(${index})">
                    ${task.completed ? 'Undo' : 'Complete'}
                </button>
 
                <button onclick="editTask(${index})">Edit</button>

                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
    });
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function isNearDeadline(dueDate) {
    let today = new Date();
    let taskDate = new Date(dueDate);

    let diffTime = taskDate - today;
    let diffDays = diffTime / (1000 * 60 * 60 * 24);

    return diffDays <= 1 && diffDays >= 0;
}

function editTask(index){
    let newTitle = prompt("Edit title", tasks[index].title);
    let newDescription = prompt("Edit description", tasks[index].description);
    let newDate = prompt("Edit due date (YYYY-MM-DD)", tasks[index].dueDate);

    if(newTitle !== null){
        tasks[index].title = newTitle;
        tasks[index].description = newDescription;
        tasks[index].dueDate = newDate;
    }

    saveTasks();
    displayTasks();
}

function filterTasks(type){
    let filteredTasks = [];

    if(type === "all"){
        filteredTasks = tasks;
    }

    if(type === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    if(type === "pending"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    displayFilteredTasks(filteredTasks);
}

function displayFilteredTasks(list){
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    list.forEach((task,index)=>{
        taskList.innerHTML += `
        <div class="task">
            <h3 style="text-decoration:${task.completed ? 'line-through':'none'}">
                ${task.title}
            </h3>
            <p>${task.description}</p>
            <p>Due: ${task.dueDate}</p>
        </div>
        `;
    });
}