const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
window.onload = function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => {
    createTask(task.text, task.completed);
  });
};

function addTask() {
  let taskText = taskInput.value.trim();
  if(taskText === "") {
    alert("Please enter a task");
    return;
  }
  createTask(taskText, false);
  saveTasks();
  taskInput.value = "";
}

function createTask(taskText, completed) {
  let li = document.createElement("li");
  let leftDiv = document.createElement("div");
  leftDiv.classList.add("task-left");
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;
  let span = document.createElement("span");
  span.innerText = taskText;
  if(completed) {
    span.classList.add("completed");
  }
  checkbox.addEventListener("change", function () {
    span.classList.toggle("completed");
    saveTasks();
  });

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", function () {
    li.remove();
    saveTasks();
  });

  li.appendChild(leftDiv);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

function saveTasks() {
  let tasks = [];
  let allTasks = document.querySelectorAll("li");
  allTasks.forEach(li => {
    let text = li.querySelector("span").innerText;
    let completed = li.querySelector("input").checked;
    tasks.push({
      text: text,
      completed: completed
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}