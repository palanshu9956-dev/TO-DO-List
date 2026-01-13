const addBtn = document.querySelector(".addTask button");
const taskInput = document.querySelector(".addTask input");
const taskList = document.querySelector(".taskList");

addBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const taskItem = document.createElement("div");
    taskItem.className = "task-item";

    const taskName = document.createElement("span");
    taskName.innerText = taskText;

    const deleteIcon = document.createElement("i");
    deleteIcon.className = "fa-solid fa-xmark";

    taskItem.appendChild(taskName);
    taskItem.appendChild(deleteIcon);
    taskList.appendChild(taskItem);

    taskInput.value = "";
});

taskList.addEventListener("click", function (e) {
    if (e.target.tagName === "I") {
        e.target.parentElement.remove();
    }
});