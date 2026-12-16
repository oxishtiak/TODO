import { useState } from "react";

function TodoForm({ onSubmit, isSubmitting }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [localError, setLocalError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setLocalError("Please enter a title.");
      return;
    }
    if (title.trim().length > 200) {
      setLocalError("Title must be 200 characters or fewer.");
      return;
    }

    setLocalError("");
    const saved = await onSubmit({
      title: title.trim(),
      description: description.trim(),
    });

    if (saved) {
      setTitle("");
      setDescription("");
    }
  }

  return (
    <section className="form-section" aria-labelledby="add-heading">
      <h2 id="add-heading" className="sr-only">
        Add a todo
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="todo-title">
              Title <span className="required">*</span>
            </label>
            <input
              id="todo-title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Buy groceries"
              maxLength={200}
              disabled={isSubmitting}
              aria-invalid={Boolean(localError)}
              aria-describedby={localError ? "title-error" : undefined}
              autoComplete="off"
            />
          </div>

          <div className="field">
            <label htmlFor="todo-description">
              Description <span className="optional">(optional)</span>
            </label>
            <textarea
              id="todo-description"
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Add a few details…"
              rows={2}
              disabled={isSubmitting}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Adding…" : "Add Todo"}
          </button>
        </div>
        {localError && (
          <p className="field-error" id="title-error">
            {localError}
          </p>
        )}
      </form>
    </section>
  );
}

export default TodoForm;
