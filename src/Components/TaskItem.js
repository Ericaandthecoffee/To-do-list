
function TaskItem({ task, onDeleteTask, onEditTask, onToggleTask }) {
    if (!task) {
        return null;
    }

    return (
        <div>
            <label>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                />
                Mark as completed
            </label>

            <h3>{task.name}</h3>
            <p>{task.description}</p>

            <button onClick={() => onEditTask(task)}>
                Edit
            </button>

            <button onClick={() => onDeleteTask(task.id)}>
                Delete
            </button>
        </div>
    );
}

export default TaskItem;


