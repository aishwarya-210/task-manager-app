import "./App.css";
import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks([
      ...tasks,
      {
        text: newTask,
        completed: false,
      },
    ]);
  };

  const deleteTask = (indexToDelete) => {
    setTasks(
      tasks.filter((_, index) => index !== indexToDelete)
    );
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed =
      !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const editTask = (index) => {
    const updatedText = prompt(
      "Edit your task:",
      tasks[index].text
    );

    if (updatedText) {
      const updatedTasks = [...tasks];
      updatedTasks[index].text = updatedText;
      setTasks(updatedTasks);
    }
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <p>
        Tasks Left:{" "}
        {tasks.filter((task) => !task.completed).length}
      </p>

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
        editTask={editTask}
      />
    </div>
  );
}

export default App;