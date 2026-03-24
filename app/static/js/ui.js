const editModal = new bootstrap.Modal(document.getElementById("editTaskModal"));


function renderTask(task) {
    const doneClass = task.is_done ? "text-decoration-line-through text-muted" : "";
    const buttonText = task.is_done ? "Undo" : "Done";

    $("#task-list").append(`
        <li class="list-group-item d-flex justify-content-between align-items-start" data-id="${task.id}">
            <div class="${doneClass}">
                <strong>${task.title}</strong><br>
                ${task.description}
            </div>
            <div class="d-flex gap-2">
                <button 
                    class="btn btn-warning btn-sm edit-task"
                    data-id="${task.id}"
                    data-title="${task.title}"
                    data-description="${task.description || ""}">
                    Edit
                </button>

                <button class="btn btn-success btn-sm toggle-task" data-id="${task.id}">
                    ${buttonText}
                </button>

                <button class="btn btn-danger btn-sm delete-task" data-id="${task.id}">
                    Delete
                </button>
            </div>
        </li>
    `);
}

function clearTaskForm() {
    $("#title").val("");
    $("#description").val("");
}

function clearTaskTitle() {
    $("#title").val("");
}

function showError(message) {
    $("#error-message").text(message).removeClass("d-none");
    setTimeout(clearError, 3000);
}

function modalShowError(message) {
    $("#modal-error-message").text(message).removeClass("d-none");
    setTimeout(clearError, 3000);
}

function clearError() {
    $("#error-message").addClass("d-none").text("");
    $("#modal-error-message").addClass("d-none").text("");
}