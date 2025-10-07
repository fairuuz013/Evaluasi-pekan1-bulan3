import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // tambah todo
  const addTodo = (text) => {
    if (text.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  // Toggle complete
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // hapus todo
  const deleteTodo = (id) => {
    const firstConfirm= window.confirm("Masa mau nyerah sih belom aja mulai");
    if (!firstConfirm) return;

    const secondConfirm= window.confirm("Padahal kamu pasti bisa loh ayo jangan nyerah");
    if (!secondConfirm) return;

    const thredConfirm= window.confirm("Ayo believe your self i know you cant do it");
    if (!thredConfirm) return;

    setTodos(todos.filter((todo) => todo.id !== id))
  };

  // filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // style utama
  const appContainerStyle = {
    maxWidth: "500px",
    margin: "30px auto",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle = {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  };

  return (
    <div style={appContainerStyle}>
      <h2 style={headerStyle}>🌿 My Todo List</h2>
      <TodoForm addTodo={addTodo} />
      <TodoFilter filter={filter} setFilter={setFilter} />
      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}
