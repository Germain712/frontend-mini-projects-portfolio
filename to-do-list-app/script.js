const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

function createTask(text) {
  const li = document.createElement("li");
  li.classList.add("task");
  li.textContent = text;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const del = document.createElement("button");
  del.textContent = "Delete";
  del.classList.add("delete");
  del.setAttribute("aria-label", "Delete task");

  del.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
  });

  li.appendChild(del);
  return li;
}

addBtn.addEventListener("click", () => {
  const task = input.value.trim();
  if (!task) return;

  const newTask = createTask(task);
  list.appendChild(newTask);

  input.value = "";
  input.focus();
});
