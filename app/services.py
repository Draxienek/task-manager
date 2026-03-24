from app import db
from app.models import Task


def get_all_tasks():
    return Task.query.order_by(Task.id.asc()).all()


def create_task(title, description):
    error = validate_task_data(title, description)

    if error:
        return None, error
    task = Task(
        title=title,
        description=description
    )

    db.session.add(task)
    db.session.commit()

    return task, None


def delete_task(task_id):
    task = Task.query.get(task_id)

    if not task:
        return None

    db.session.delete(task)
    db.session.commit()

    return task


def toggle_task_done(task_id):
    task = Task.query.get(task_id)

    if not task:
        return None

    task.is_done = not task.is_done
    db.session.commit()

    return task


def update_task(task_id, title, description):
    task = Task.query.get(task_id)

    if not task:
        return None, "Task not found"

    error = validate_task_data(title, description)

    if error:
        return None, error

    task.title = title
    task.description = description
    db.session.commit()

    return task, None


def validate_task_data(title, description):
    if not title or not title.strip():
        return "Title is required"

    if len(title.strip()) > 120:
        return "Title mus be 120 characters or less"

    if description and len(description) > 1000:
        return "Description must be 1000 characters or less"

    return None
