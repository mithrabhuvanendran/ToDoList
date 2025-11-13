const main = document.querySelector("main");

const form = main.querySelector(".todos .todolist .task-details form");

let taskArr = JSON.parse(localStorage.getItem("Task")) || [];
let editIdx = null;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskVal = form.querySelector("input[type='text']").value;
  console.info(taskVal);

  if (editIdx !== null) {
    // Update
    taskArr = taskArr.map((item, idx) => (idx === editIdx ? taskVal : item));

    form.querySelector("input[type='text']").value = "";
    editIdx = null;
  } else {
    // New
    taskArr.push(taskVal);
    updateTask(taskArr, 0);
    form.querySelector("input[type='text']").value = "";
  }

  localStorage.setItem("Task", JSON.stringify(taskArr));
  displayTask(taskArr);
});
console.info(taskArr);

function displayTask(taskList) {
  const Tbody = main.querySelector(".todos .todolist .task-details table tbody");

  Tbody.innerHTML = `
    ${
      taskArr.length >= 0 &&
      taskList
        .map(
          (list, idx) => `
            <tr>
                <td>${idx + 1}</td>
                <td>${list}</td>
                <td>
                  <button onclick="handleEdit(${idx})">Edit</button>
                </td>
                <td>
                  <button onclick="handleDelete(${idx})">Delete</button>
                </td>
            </tr>
        `
        )
        .join("")
    }
`;
}

displayTask(taskArr);

function handleEdit(idx) {
  const findVal = taskArr.find((_, index) => idx === index);

  form.querySelector("input[type='text']").value = findVal;
  console.info(findVal);

  editIdx = idx;
}

let count = 0;

function handleDelete(idx) {
  taskArr = taskArr.filter((_, index) => idx !== index);
  count = count + 1;
  localStorage.setItem("Task", JSON.stringify(taskArr));
  displayTask(taskArr);
  updateTask(taskArr, count);
}

updateTask(taskArr, count)

function updateTask(taskArr, count) {
  const taskUpdates = main.querySelector(".todos .task-updates");

  taskUpdates.innerHTML = `
    <p>Completed Tasks: ${count}</p>
    <p>Uncompleted Tasks: ${taskArr.length}</p>
`;
}
