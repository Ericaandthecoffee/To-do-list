
import TaskItem from "./TaskItem";

function TaskList({ tasks, onDeleteTask, onEditTask, onToggleTask }) {
    return (
        <div>
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onDeleteTask={onDeleteTask}
                    onEditTask={onEditTask}
                    onToggleTask={onToggleTask}
                />
            ))}
        </div>
    );
}

export default TaskList;

