const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const todoList = document.getElementById("todo-list");


form.addEventListener("submit", function(event) {

   
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

   
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "x";
    deleteButton.classList.add("delete-btn");
    deleteButton.type = "button";

    
    li.appendChild(span);
    li.appendChild(deleteButton);

    
    todoList.appendChild(li);

    
    taskInput.value = "";
});

todoList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {
        event.target.parentElement.remove();

    } else {

       
        const task = event.target.closest("li");

        if (task) {

           
            task.classList.toggle("done");

        }
    }

});
