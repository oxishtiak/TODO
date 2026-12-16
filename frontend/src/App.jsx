import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import { createTodo, deleteTodo, getTodos, updateTodo } from "./services/todoApi.js";

// Turn DRF's JSON error body into one readable sentence for the banner.
function formatApiError(error, fallbackMessage) {
  if (!error.response) {
    return "Cannot reach the server. Check that Django is running, then try again.";
  }

  const data = error.response.data;
  if (!data) {
    return fallbackMessage;
  }

  const messages = Object.entries(data)
    .map(([field, value]) => {
      const text = Array.isArray(value) ? value.join(" ") : String(value);
      return field === "detail" ? text : `${field}: ${text}`;
    })
    .filter(Boolean);

  return messages.length ? messages.join(" ") : fallbackMessage;
}

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [busyIds, setBusyIds] = useState([]);

  useEffect(() => {
    let isActive = true;

    getTodos()
      .then((data) => {
        if (isActive) {
          setTodos(data);
        }
      })
      .catch((requestError) => {
        if (isActive) {
          setError(formatApiError(requestError, "Could not load todos."));
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const addBusyId = (id) => setBusyIds((current) => [...current, id]);
  const removeBusyId = (id) => setBusyIds((current) => current.filter((item) => item !== id));

  async function handleCreate(todoData) {
    clearMessages();
    setIsCreating(true);

    try {
      const createdTodo = await createTodo(todoData);
      setTodos((current) => [createdTodo, ...current]);
      setSuccess("Todo added successfully.");
      return true;
    } catch (requestError) {
      setError(formatApiError(requestError, "Could not add the todo."));
      return false;
    } finally {
      setIsCreating(false);
    }
  }

  async function handleToggle(todo) {
    clearMessages();
    addBusyId(todo.id);

    try {
      const updatedTodo = await updateTodo(todo.id, { is_completed: !todo.is_completed });
      setTodos((current) =>
        current.map((item) => (item.id === updatedTodo.id ? updatedTodo : item)),
      );
      setSuccess(updatedTodo.is_completed ? "Todo marked as completed." : "Todo marked as pending.");
    } catch (requestError) {
      setError(formatApiError(requestError, "Could not update the todo."));
    } finally {
      removeBusyId(todo.id);
    }
  }

  async function handleUpdate(id, todoData) {
    clearMessages();
    addBusyId(id);

    try {
      const updatedTodo = await updateTodo(id, todoData);
      setTodos((current) =>
        current.map((item) => (item.id === updatedTodo.id ? updatedTodo : item)),
      );
      setSuccess("Todo updated successfully.");
      return true;
    } catch (requestError) {
      setError(formatApiError(requestError, "Could not save the changes."));
      return false;
    } finally {
      removeBusyId(id);
    }
  }

  async function handleDelete(todo) {
    clearMessages();

    const confirmed = window.confirm(`Delete "${todo.title}"? This cannot be undone.`);
    if (!confirmed) {
      return;
    }

    addBusyId(todo.id);

    try {
      await deleteTodo(todo.id);
      setTodos((current) => current.filter((item) => item.id !== todo.id));
      setSuccess("Todo deleted.");
    } catch (requestError) {
      setError(formatApiError(requestError, "Could not delete the todo."));
    } finally {
      removeBusyId(todo.id);
    }
  }

  return (
    <div className="app-shell">
      <main className="app-card">
        <header className="app-header">
          <div>
            <p className="eyebrow">Simple task manager</p>
            <h1>My Todo App</h1>
          </div>
          <span className="task-count" aria-label={`${todos.length} tasks`}>
            {todos.length} {todos.length === 1 ? "task" : "tasks"}
          </span>
        </header>

        <TodoForm onSubmit={handleCreate} isSubmitting={isCreating} />

        {error && (
          <div className="message message-error" role="alert">
            {error}
          </div>
        )}
        {success && (
          <div className="message message-success" role="status">
            {success}
          </div>
        )}

        <section className="list-section" aria-labelledby="tasks-heading">
          <div className="section-heading">
            <h2 id="tasks-heading">Tasks</h2>
            {!loading && todos.length > 0 && <span className="hint">Newest first</span>}
          </div>

          {loading ? (
            <div className="state state-loading" role="status">
              <span className="spinner" aria-hidden="true" />
              Loading todos…
            </div>
          ) : (
            <TodoList
              todos={todos}
              busyIds={busyIds}
              onToggle={handleToggle}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </section>

        <footer className="app-footer">Django REST Framework + React</footer>
      </main>
    </div>
  );
}

export default App;
