import React from "react";

const TodoFilter = ({ filter, setFilter }) => {
  const buttonStyle = (isActive) => ({
    padding: "8px 12px",
    margin: "5px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    backgroundColor: isActive ? "#4CAF50" : "#ddd",
    color: isActive ? "white" : "black",
  });

  return (
    <div style={{ textAlign: "center", marginBottom: "15px" }}>
      <button
        style={buttonStyle(filter === "all")}
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        style={buttonStyle(filter === "active")}
        onClick={() => setFilter("active")}
      >
        Active
      </button>
      <button
        style={buttonStyle(filter === "completed")}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
    </div>
  );
};

export default TodoFilter;
