function addTask(){

    let taskInput =
        document.getElementById("taskInput");

    let taskDate =
        document.getElementById("taskDate");

    let taskText = taskInput.value;

    let dateValue = taskDate.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.classList.add("task");

    li.innerHTML = `

        <h3>${taskText}</h3>

        <p>${dateValue}</p>

        <div class="task-buttons">

            <button class="complete-btn"
                onclick="completeTask(this)">
                Complete
            </button>

            <button class="edit-btn"
                onclick="editTask(this)">
                Edit
            </button>

            <button class="delete-btn"
                onclick="deleteTask(this)">
                Delete
            </button>

        </div>

    `;

    document.getElementById("taskList")
        .appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}

function completeTask(button){

    button.parentElement.parentElement
        .classList.toggle("completed");
}

function deleteTask(button){

    button.parentElement.parentElement.remove();
}

function editTask(button){

    let task =
        button.parentElement.parentElement;

    let taskTitle =
        task.querySelector("h3");

    let newTask =
        prompt("Edit Task",taskTitle.innerText);

    if(newTask !== null){
        taskTitle.innerText = newTask;
    }
}