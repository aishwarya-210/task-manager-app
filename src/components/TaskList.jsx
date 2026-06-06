function TaskList({
  tasks,
  deleteTask,
  toggleComplete,
  editTask,
}) {
  return (
    <div>
      {tasks.length === 0 ? (
        <p>No Tasks Yet</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              <span
                onClick={() => toggleComplete(index)}
                style={{
                  cursor: "pointer",
                  textDecoration: task.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {task.completed ? "✅ " : "⬜ "}
                {task.text}
              </span>

              <button
                onClick={() => editTask(index)}
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;