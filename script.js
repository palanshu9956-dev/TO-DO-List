const addBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  const task = document.createElement("div");
  task.className = "task";

  const span = document.createElement("span");
  span.innerText = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "delete";

  const completeBtn = document.createElement("button");
  completeBtn.innerText = "Mark as Completed";
  completeBtn.className = "complete";

  deleteBtn.onclick = () => task.remove();
  completeBtn.onclick = () => task.classList.toggle("completed");

  task.append(span, deleteBtn, completeBtn);
  taskList.appendChild(task);

  taskInput.value = "";
}