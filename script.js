let tasks = [];
let selectedIndex = null;

function addTask() {
  const task = getFormData();
  if (!task.title) {
    alert("Title required");
    return;
  }

  tasks.push(task);
  clearForm();
  renderTasks();
}

function editTask() {
  if (selectedIndex === null) {
    alert("Select a task first");
    return;
  }

  tasks[selectedIndex] = getFormData();
  clearForm();
  renderTasks();
}

function deleteTask() {
  if (selectedIndex === null) {
    alert("Select a task first");
    return;
  }

  tasks.splice(selectedIndex, 1);
  clearForm();
  renderTasks();
}

function getFormData() {
  return {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    duration: document.getElementById("duration").value,
    date: document.getElementById("date").value,
    completed: document.getElementById("completed").checked
  };
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("duration").value = "";
  document.getElementById("date").value = "";
  document.getElementById("completed").checked = false;
  selectedIndex = null;
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";
    div.onclick = () => selectTask(index);

    div.innerHTML = `
      <div>
        <strong>${task.title}</strong><br>
        <small>${task.date || "No date"} • ${task.duration}</small>
      </div>
      <div class="status ${task.completed ? 'completed' : 'pending'}">
        ${task.completed ? "✔ Completed" : "● Pending"}
      </div>
    `;

    taskList.appendChild(div);
  });
}

function selectTask(index) {
  selectedIndex = index;
  const task = tasks[index];

  document.getElementById("title").value = task.title;
  document.getElementById("description").value = task.description;
  document.getElementById("duration").value = task.duration;
  document.getElementById("date").value = task.date;
  document.getElementById("completed").checked = task.completed;
}
