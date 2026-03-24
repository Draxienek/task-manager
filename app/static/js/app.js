const editModal = new bootstrap.Modal(document.getElementById("editTaskModal"));


$("#btn-add-task").on("click", function () {
    const title = $("#title").val();
    const description = $("#description").val();

    $.ajax({
        url: "/tasks",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({
            title: title,
            description: description
        }),
        success: function (response) {
            renderTask(response);
            $("#title").val("");
            $("#description").val("");
        },
        error: function () {
            console.log("Błąd przy dodawaniu taska");
        }
    });

});

$("#save-task-changes").on("click", function () {
    const taskId = $("#edit-task-id").val();
    const title = $("#edit-title").val();
    const description = $("#edit-description").val();

    $.ajax({
        url: `/tasks/${taskId}`,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify({
            title: title,
            description: description
        }),
        success: function (response) {
            console.log("zaktualizowano task:", response);

            editModal.hide();

            loadTasks();
        },
        error: function () {
            console.log("blad przy edycji taska");
        }
    })
})

$(document).on("click", ".delete-task", function () {
    const button = $(this);
    const taskId = $(this).data("id");

    $.ajax({
        url: `/tasks/${taskId}`,
        method: "DELETE",
        success: function (response) {
            console.log("usunieto", response);

            $(button.closest("li").remove());
        },
        error: function () {
            console.log("blad przy usuwaniu");
        }
    });
});

$(document).on("click", ".toggle-task", function () {
    const taskId = $(this).data("id");

    $.ajax({
        url: `/tasks/${taskId}/toggle`,
        method: "PATCH",
        success: function (response) {
            console.log("zmieniono status:", response);

            $("#task-list").empty();
            loadTasks();
        },
        error: function () {
            console.log("blad przy zmianie statusu taska");
        }
    });
});

$(document).on("click", ".edit-task", function () {
    const taskId = $(this).data("id");
    const title = $(this).data("title");
    const description = $(this).data("description");

    $("#edit-task-id").val(taskId);
    $("#edit-title").val(title);
    $("#edit-description").val(description);

    editModal.show();


})

function renderTask(task) {
    const doneClass = task.is_done ? "text-decoration-line-through text-muted" : "";
    const buttonText = task.is_done ? "Undo" : "Done";

    $("#task-list").append(
        `<li class = "list-group-item d-flex justify-content-between align-items-start" data-id="${task.id}">
            <div class ="${doneClass}">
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
        </li>`
    )
};

function loadTasks() {
    $.ajax({
        url: "/tasks",
        method: "GET",
        success: function (response) {
            $("#task-list").empty();

            response.tasks.forEach(function (task) {
                renderTask(task);
                console.log("zaladowano")
            });
        },
        error: function () {
            console.log("blad");
        }
    });
}

loadTasks();