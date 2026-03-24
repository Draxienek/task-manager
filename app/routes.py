from flask import jsonify, request, render_template
from flask import Blueprint
from app.services import get_all_tasks, create_task, delete_task, toggle_task_done, update_task


main = Blueprint("main", __name__)


@main.route("/")
def home():
    return "Hello Flask"


@main.route("/tasks")
def get_tasks():
    tasks = get_all_tasks()

    result = []

    for task in tasks:
        result.append({
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "is_done": task.is_done,
            "created_at": task.created_at
        })

    return jsonify({"tasks": result})


@main.route("/tasks", methods=["POST"])
def add_task():
    data = request.get_json()

    title = data.get("title")
    description = data.get("description")

    task, error = create_task(title, description)

    if error:
        return jsonify({"error": error}), 400

    return jsonify({
        "id": task.id,
        "title": task.title,
        "description": task.description,
        "is_done": task.is_done
    })


@main.route("/app")
def app_page():
    return render_template("index.html")


@main.route("/tasks/<int:task_id>", methods=["DELETE"])
def remove_task(task_id):
    task = delete_task(task_id)

    if not task:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({
        "message": "Task deleted",
        "id": task.id
    })


@main.route("/tasks/<int:task_id>/toggle", methods=["PATCH"])
def toggle_task(task_id):
    task = toggle_task_done(task_id)

    if not task:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({
        "id": task.id,
        "title": task.title,
        "description": task.description,
        "is.done": task.is_done
    })


@main.route("/tasks/<int:task_id>", methods=["PUT"])
def edit_task(task_id):
    data = request.get_json()

    title = data.get("title")
    description = data.get("description")

    task, error = update_task(task_id, title, description)

    if error:
        if error == "Task not found":
            return jsonify({"error": error}), 404
        return jsonify({"error": error}), 400

    if not task:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({
        "id": task.id,
        "title": task.title,
        "description": task.description,
        "is_done": task.is_done
    })
