let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = "task-item";

        let span = document.createElement("span");
        span.className = "task-name";
        span.textContent = task;

        let btn = document.createElement("button");
        btn.className = "delete-btn";
        btn.textContent = "Delete";
        btn.addEventListener("click", () => deleteTask(index));

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value.trim();
    if (!value) {
        input.classList.add("invalid");
        setTimeout(() => input.classList.remove("invalid"), 450);
        return;
    }

    tasks.push(value);
    input.value = "";
    showTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    showTasks();
}

showTasks();