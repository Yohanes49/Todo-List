const taskForm = document.getElementById("taskForm");
const task = document.getElementById("task");
const taskList = document.getElementById("taskList");
const clear = document.getElementById("clearCompleted");
const tasksLeft = document.getElementById("tasksLeft");
const filters = document.querySelector(".filters");
const filterButtons = document.querySelectorAll("[data-filter]");

let currentFilter = "all";

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function updateCount() {
  const left = tasks.filter(function (item) {
    return !item.completed;
  }).length;
  const word = left === 1 ? "task" : "tasks";
  tasksLeft.textContent = `${left} ${word} left`;
}
function renderTasks() {
  taskList.innerHTML = "";
  /* for (const taskItem of tasks) {
    console.log(taskItem.text);
  }*/
  const filteredTasks = tasks.filter(function (item) {
    if (currentFilter === "all") {
      return true;
    } else if (currentFilter === "active") {
      return !item.completed;
    } else if (currentFilter === "done") {
      return item.completed;
    }
  });
  filteredTasks.forEach(function (item) {
    const li = document.createElement("li");
    if (item.completed) {
      li.classList.add("done");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.completed;
    checkbox.addEventListener("change", function () {
      item.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = item.text;

    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "Delete";
    del.addEventListener("click", function () {
      tasks = tasks.filter(function (taskItem) {
        return taskItem.id !== item.id;
      });
      saveTasks();
      renderTasks();
    });

    li.append(checkbox, span, del);
    taskList.appendChild(li);
  });
  updateCount();
}
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = task.value.trim();

  if (taskText === "") {
    return;
  }
  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  task.value = "";
});
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});
clear.addEventListener("click", function () {
  tasks = tasks.filter(function (item) {
    return !item.completed;
  });
  saveTasks();
  renderTasks();
});
renderTasks();
