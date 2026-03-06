
export default function TodoItem({ id, title, completed, toggleTodo, deleteTodo }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={completed} onChange={(e) => toggleTodo(id, e.target.checked)} />
        <span className={completed ? "completed" : ""}>{title}</span>
      </label>
      <button className="btn btn-danger" onClick={() => deleteTodo(id)}>Delete</button>
    </li>
  );
}
