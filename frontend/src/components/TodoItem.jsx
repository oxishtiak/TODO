import { useState } from "react";

function formatDate(value) {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function TodoItem({ todo, isBusy, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");
  const [isCompleted, setIsCompleted] = useState(todo.is_completed);
  const [localError, setLocalError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const isDisabled = isBusy || isSaving;

  function startEditing() {
    setTitle(todo.title);
    setDescription(todo.description || "");
    setIsCompleted(todo.is_completed);
    setLocalError("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setLocalError("");
    setIsEditing(false);
  }

  async function handleSave(event) {
    event.preventDefault();

    if (!title.trim()) {
      setLocalError("Title is required.");
      return;
    }
    if (title.trim().length > 200) {
      setLocalError("Title must be 200 characters or fewer.");
      return;
    }

    setLocalError("");
    setIsSaving(true);

    try {
      const saved = await onUpdate(todo.id, {
        title: title.trim(),
        description: description.trim(),
        is_completed: isCompleted,
      });
      if (saved) {
        setIsEditing(false);
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <li className={`todo-item${todo.is_completed ? " is-completed" : ""}`}>
      {isEditing ? (
        <form className="edit-form" onSubmit={handleSave}>
          <div className="field">
            <label htmlFor={`edit-title-${todo.id}`}>Title</label>
            <input
              id={`edit-title-${todo.id}`}
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={200}
              disabled={isDisabled}
              aria-invalid={Boolean(localError)}
            />
          </div>

          <div className="field">
            <label htmlFor={`edit-description-${todo.id}`}>Description</label>
            <textarea
              id={`edit-description-${todo.id}`}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={2}
              disabled={isDisabled}
            />
          </div>

          <label className="checkbox-label" htmlFor={`edit-completed-${todo.id}`}>
            <input
              id={`edit-completed-${todo.id}`}
              type="checkbox"
              checked={isCompleted}
              onChange={(event) => setIsCompleted(event.target.checked)}
              disabled={isDisabled}
            />
            Completed
          </label>

          {localError && <p className="field-error">{localError}</p>}

          <div className="edit-actions">
            <button type="submit" className="btn btn-primary btn-small" disabled={isDisabled}>
              {isSaving ? "Saving…" : "Save"}
            </button>
            <button type="button" className="btn btn-ghost btn-small" onClick={cancelEditing} disabled={isSaving}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="todo-content">
          <button
            type="button"
            className={`status-toggle${todo.is_completed ? " checked" : ""}`}
            onClick={() => onToggle(todo)}
            disabled={isDisabled}
            aria-pressed={todo.is_completed}
            aria-label={
              todo.is_completed
                ? `Mark ${todo.title} as pending`
                : `Mark ${todo.title} as completed`
            }
          >
            <span aria-hidden="true">{todo.is_completed ? "✓" : ""}</span>
          </button>

          <div className="todo-body">
            <div className="todo-title-row">
              <h3>{todo.title}</h3>
              <span className={`badge ${todo.is_completed ? "badge-completed" : "badge-pending"}`}>
                {todo.is_completed ? "Completed" : "Pending"}
              </span>
            </div>
            {todo.description && <p className="todo-description">{todo.description}</p>}
            <p className="todo-date">Created {formatDate(todo.created_at)}</p>
          </div>

          <div className="todo-actions">
            <button type="button" className="btn btn-secondary btn-small" onClick={startEditing} disabled={isDisabled}>
              Edit
            </button>
            <button type="button" className="btn btn-danger btn-small" onClick={() => onDelete(todo)} disabled={isDisabled}>
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default TodoItem;
