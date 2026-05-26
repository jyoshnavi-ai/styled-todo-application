import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false
      }
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  const toggleTask = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed
            }
          : todo
      )
    );
  };

  const total = todos.length;

  const completed =
    todos.filter(
      (todo) => todo.completed
    ).length;

  const pending = total - completed;

  return (
    <div className="main">
      <div className="container">

        <h1>Todo Dashboard</h1>
        <p className="subtitle">
          Manage your tasks efficiently
        </p>

        <div className="stats">

          <div className="box">
            <h2>{total}</h2>
            <p>Total</p>
          </div>

          <div className="box">
            <h2>{completed}</h2>
            <p>Completed</p>
          </div>

          <div className="box">
            <h2>{pending}</h2>
            <p>Pending</p>
          </div>

        </div>

        <div className="inputSection">

          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
          />

          <button onClick={addTask}>
            Add
          </button>

        </div>

        <div className="todoList">

          {todos.length === 0 ? (
            <p>No Tasks Added</p>
          ) : (
            todos.map((todo) => (
              <div
                className="todoCard"
                key={todo.id}
              >

                <span
                  className={
                    todo.completed
                      ? "completed"
                      : ""
                  }
                  onClick={() =>
                    toggleTask(todo.id)
                  }
                >
                  {todo.text}
                </span>

                <button
                  className="deleteBtn"
                  onClick={() =>
                    deleteTask(todo.id)
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default App;