
import { useState, useEffect } from 'react';
import TaskList from "./Components/TaskList";
import TaskForm from "./Components/TaskForm";
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        return JSON.parse(savedTasks);
    }

    return [
        {
            id: 1,
            name: "Swimming lesson",
            description: "Practice swimming for one hour",
            completed: false
        },
        {
            id: 2,
            name: "Grocery shopping",
            description: "Weekly shopping at supermarket",
            completed: false
        }
    ];
});
   useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
  

    const [editingTask, setEditingTask] = useState(null);

    function addTask(newTask) {
        setTasks((prevTasks) => [...prevTasks, newTask]);
    }

    function deleteTask(id) {
        const updatedTasks = tasks.filter((task) => task.id !== id);
        setTasks(updatedTasks);
    }

    function startEditing(task) {
        setEditingTask(task);
    }

    function updateTask(updatedTask) {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
            )
        );

        setEditingTask(null);
    }
    function toggleTask(id) {
    setTasks((prevTasks) =>
        prevTasks.map((task) =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        )
    );
}
    return (
        <div className="App">
            <h1>TO-DO-LIST</h1>

            <p>Total Tasks: {tasks.length}</p>

            <TaskForm
                onAddTask={addTask}
                editingTask={editingTask}
                onUpdateTask={updateTask}
            />

            <TaskList
                tasks={tasks}
                onDeleteTask={deleteTask}
                onEditTask={startEditing}
                onToggleTask={toggleTask}
            />
        </div>
    );
}

export default App;
