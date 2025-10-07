import React from "react";

const TodoItem = ({ todo, toggleTodo, deleteTodo }) => {
  const todoStyle = {
    textDecoration: todo.completed ? "line-through" : "none",
    flex: 1,
    color: todo.completed ? "#999" : "#222",
    fontSize: "16px",
    cursor: "pointer",
  };

  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
    transition: "all 0.2s",
  };

  const buttonStyle = {
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "6px 10px",
    cursor: "pointer",
  };

  return (
    <div style={containerStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span style={todoStyle} onClick={() => toggleTodo(todo.id)}>
          {todo.text}
        </span>
      </div>
      <button style={buttonStyle} onClick={() => deleteTodo(todo.id)}>
        ❌
      </button>
    </div>
  );
};

export default TodoItem;
