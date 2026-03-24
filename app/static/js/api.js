function fetchTasks(successCallback, errorCallback) {
    $.ajax({
        url: "/tasks",
        method: "GET",
        success: successCallback,
        error: errorCallback

    });
}

function createTaskRequest(taskData, successCallback, errorCallback) {
    $.ajax({
        url: "/tasks",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(taskData),
        success: successCallback,
        error: errorCallback
    });
}

function deleteTaskRequest(taskId, successCallback, errorCallback) {
    $.ajax({
        url: `/tasks/${taskId}`,
        method: "DELETE",
        success: successCallback,
        error: errorCallback
    });
}

function toggleTaskRequest(taskId, successCallback, errorCallback) {
    $.ajax({
        url: `/tasks/${taskId}/toggle`,
        method: "PATCH",
        success: successCallback,
        error: errorCallback
    });
}

function updateTaskRequest(taskId, taskData, successCallback, errorCallback) {
    $.ajax({
        url: `/tasks/${taskId}`,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(taskData),
        success: successCallback,
        error: errorCallback
    });
}