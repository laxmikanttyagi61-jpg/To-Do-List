
let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

button.addEventListener("click", function() {

    let task = input.value;

    if (task == "") {
        alert("Please enter a task");
    }

    else {
        let li = document.createElement("li");

        li.innerText = task;

        // Complete Button
        let done = document.createElement("button");
        done.innerText = "Done";

        done.onclick = function() {
            li.style.textDecoration = "line-through";
        };

        // Delete Button
        let del = document.createElement("button");
        del.innerText = "Delete";

        del.onclick = function() {
            li.remove();
        };

        li.appendChild(done);
        li.appendChild(del);

        list.appendChild(li);

        input.value = "";
    }
});
