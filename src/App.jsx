
import { useEffect, useState } from "react";
import NewTodoForm from "./NewTodoForm.jsx";
import TodoItem from "./TodoItem.jsx";
import "./styles.css";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("ITEMS");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(todos));
  }, [todos]);

  function addTodo(title) {
    const id = (crypto?.randomUUID && crypto.randomUUID()) || `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setTodos((current) => [...current, { id, title, completed: false }]);
  }

  function toggleTodo(id, completed) {
    setTodos((current) => current.map((t) => (t.id === id ? { ...t, completed } : t)));
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((t) => t.id !== id));
  }

  return (
    <>
      <NewTodoForm onSubmit={addTodo} />
      <h1 className="header">Todo List</h1>
      <ul className="list">
        {todos.length === 0 && "No Todos"}
        {todos.map((todo) => (
          <TodoItem key={todo.id} {...todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        ))}
      </ul>
    </>
  );
}
