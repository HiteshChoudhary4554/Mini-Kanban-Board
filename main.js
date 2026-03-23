const addBtns = document.querySelectorAll(".add-btn");
const cols = document.querySelectorAll(".column");

let dragTask = undefined;

function addTaskFunc(e) {
  const taskText = prompt("Enter Task !");
  const div = document.createElement("div");
  div.className = "task";
  div.textContent = taskText;
  div.setAttribute("draggable", true);
  e.target.previousElementSibling.appendChild(div);
}

addBtns.forEach((addBtn) => {
  addBtn.addEventListener("click", addTaskFunc);
});

cols.forEach((col) => {
  col.addEventListener("dragstart", (e) => {
    if (e.target.classList.contains("task")) {
      dragTask = e.target;
      e.target.classList.add("dragging");
    }
  });

  col.addEventListener("dragend", (e) => {
    if (e.target.classList.contains("task")) {
      dragTask = null;
      e.target.classList.remove("dragging");
    }
  });

  col.addEventListener("dragover", (e) => {
    e.preventDefault();
    col.classList.add("drag-over");
  });

  col.addEventListener("dragleave", (e) => {
    col.classList.remove("drag-over");
  });
  col.addEventListener("drop", (e) => {
    col.classList.remove("drag-over");
    if (dragTask) {
      col.querySelector(".tasks").appendChild(dragTask);
    }
  });
});
