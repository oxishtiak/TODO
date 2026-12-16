import TodoItem from "./TodoItem.jsx";

function TodoList({ todos, busyIds, onToggle, onUpdate, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="state state-empty">
        <div className="empty-icon" aria-hidden="true">
          ✓
        </div>
        <h3>No todos yet</h3>
        <p>Add your first task above and it will appear here.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isBusy={busyIds.includes(todo.id)}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
