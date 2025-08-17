let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let taskDiv = document.querySelector(".tasks");
let arryOfTasks = [];
getDataFromLocalStorage();
if (window.localStorage.getItem("Tasks")) {
  arryOfTasks = JSON.parse(localStorage.getItem("Tasks"));
}
submit.onclick = function () {
  if (input.value !== "") {
    addTasksToArray(input.value);
    input.value = "";
  }
};

taskDiv.addEventListener("click", function (e) {
  if (e.target.className === "del") {
    e.target.parentElement.remove();
    deleteTaskWith(e.target.parentElement.getAttribute("data-id"));
  }
});
function deleteTaskWith(taskId) {
  arryOfTasks = arryOfTasks.filter((task) => task.id != taskId);

  addDataToLocalStorageFrom(arryOfTasks);
}

function addTasksToArray(taskText) {
  let task = {
    id: Date.now(),
    title: taskText,
    completed: false,
  };
  arryOfTasks.push(task);
  addElementsToPageFrom(arryOfTasks);
  addDataToLocalStorageFrom(arryOfTasks);
  getDataFromLocalStorage(arryOfTasks);
}
function addElementsToPageFrom(arryOfTasks) {
  taskDiv.innerHTML = "";
  arryOfTasks.forEach((task) => {
    let div = document.createElement("div");
    if (task.completed) {
      div.className = "task done";
    }
    div.className = "task";
    div.setAttribute("data-id", task.id);
    div.appendChild(document.createTextNode(task.title));
    let span = document.createElement("span");
    span.className = "del";
    span.appendChild(document.createTextNode("delete"));
    div.append(span);
    taskDiv.appendChild(div);
  });
}
function addDataToLocalStorageFrom(arryOfTasks) {
  window.localStorage.setItem("Tasks", JSON.stringify(arryOfTasks));
}
function getDataFromLocalStorage() {
  let data = window.localStorage.getItem("Tasks");
  if (data) {
    let tasks = JSON.parse(data);
    addElementsToPageFrom(tasks);
  }
}
