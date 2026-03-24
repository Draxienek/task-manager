function loadTasks() {
    fetchTasks(
        function (response) {
            console.log("Zaladowano taski:", response);

            $("#task-list").empty();
            console.log("wyczyszczono liste");

            response.tasks.forEach(function (task) {
                console.log("probuje renderowac taski");
                renderTask(task);
                console.log("zaladowano taski");
            });
        },
        function () {
            console.log("Blad przy ladowaniu taskow");
        }
    );
}

// events

$("#btn-add-task").on("click", function () {
    const title = $("#title").val();
    const description = $("#description").val();

    clearError();

    if (!title || !title.trim()) {
        showError("Title is required");
        clearTaskTitle();
        return;
    }
    createTaskRequest(
        {
            title: title,
            description: description
        },
        function (response) {
            console.log("dodano:", response);

            clearError();
            renderTask(response);
            clearTaskForm();

        },
        function (xhr) {
            console.log("Blad przy dodawaniu taska")
            const errorMessage = xhr.responseJSON?.error || "Błąd przy dodawaniu taska";
            showError(errorMessage);
        }
    );
});

$(document).on("click", ".delete-task", function () {
    const taskId = $(this).data("id");
    console.log("delete klikniety");
    deleteTaskRequest(
        taskId,
        function (response) {
            console.log("Usunieto:", response);

            $(`button[data-id="${taskId}"]`).closest("li").remove();
        },

        function () {
            console.log("Blad przy usuwaniu taska");
        }
    );
});

$(document).on("click", ".toggle-task", function () {
    const taskId = $(this).data("id");

    toggleTaskRequest(
        taskId,
        function (response) {
            console.log("Zmieniono status:", response);
            loadTasks();
        },
        function () {
            console.log("Blad przy zmianie statusu taska");
        }
    );
});

$(document).on("click", ".edit-task", function () {
    const taskId = $(this).data("id");
    const title = $(this).data("title");
    const description = $(this).data("description");

    $("#edit-task-id").val(taskId);
    $("#edit-title").val(title);
    $("#edit-description").val(description);

    editModal.show();
});

$("#save-task-changes").on("click", function () {
    const taskId = $("#edit-task-id").val();
    const title = $("#edit-title").val();
    const description = $("#edit-description").val();

    updateTaskRequest(
        taskId,
        { title: title, description: description },
        function (response) {
            console.log("Zaktualizowano task:", response);

            editModal.hide();
            loadTasks();
        },
        function (xhr) {
            console.log("blad przy edycji taska");
            const errorMessage = xhr.responseJSON?.error || "Błąd przy edycji taska";
            modalShowError(errorMessage);

        }
    );
});

loadTasks();