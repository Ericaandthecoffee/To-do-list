
import { useState, useEffect } from "react";

function TaskForm({ onAddTask, editingTask, onUpdateTask }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

   
    useEffect(() => {
        if (editingTask) {
            setName(editingTask.name);
            setDescription(editingTask.description);
        } else {
            setName("");
            setDescription("");
        }
    }, [editingTask]);

    function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim() || !description.trim()) {
            alert("Please fill in both fields");
            return;
        }

        if (editingTask) {
           
            onUpdateTask({
                ...editingTask,
                name: name.trim(),
                description: description.trim()
            });
        } else {
         
            onAddTask({
                id: Date.now(),
                name: name.trim(),
                description: description.trim(),
                completed: false
            });
        }

        setName("");
        setDescription("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>{editingTask ? "Edit Task" : "Add a New Task"}</h2>

            <input
                type="text"
                placeholder="Task name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <textarea
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">
                {editingTask ? "Update Task" : "Add Task"}
            </button>
        </form>
    );
}

export default TaskForm;


