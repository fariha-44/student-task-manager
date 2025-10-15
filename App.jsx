import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // 🟢 Load saved tasks when page loads
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  // 🟢 Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">
      <h1>Student Task Manager</h1>
      <div className="input-area">
        <input
          type="text"
          placeholder="Enter new task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <h2>Tasks</h2>
      <ul>
        {tasks.length === 0 ? (
          <p>No tasks yet 😄</p>
        ) : (
          tasks.map((t, index) => (
            <li key={index}>
              {t}
              <button className="remove-btn" onClick={() => removeTask(index)}>
                Remove
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
