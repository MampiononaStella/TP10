import { useState, useRef } from "react";
import { useTasks } from "../state/TasksContext.jsx";

function TaskForm() {
  const { dispatch } = useTasks();
  const inputRef = useRef(null);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("normale");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const clean = title.trim();
    if (clean.length < 3) {
      setError("Le titre doit contenir au moins 3 caractères.");
      return;
    }
    dispatch({
      type: "added",
      id: crypto.randomUUID(),
      title: clean,
      priority,
      dueDate,
    });
    setTitle("");
    setPriority("normale");
    setDueDate("");
    setError("");
    inputRef.current.focus();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="task-title" className="sr-only">
        Titre de la tâche
      </label>
      <input
        ref={inputRef}
        id="task-title"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError("");
        }}
        placeholder="Nouvelle tâche..."
        maxLength={80}
        aria-invalid={error !== ""}
        aria-describedby={error ? "task-error" : undefined}
      />

      <label htmlFor="task-priority" className="sr-only">
        Priorité
      </label>
      <select
        id="task-priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="basse">Basse</option>
        <option value="normale">Normale</option>
        <option value="haute">Haute</option>
      </select>

      <label htmlFor="task-date" className="sr-only">
        Échéance
      </label>
      <input
        id="task-date"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button
        type="submit"
        className="btn btn-primary"
        disabled={title.trim().length === 0}
      >
        Ajouter
      </button>

      <small
        style={{
          width: "100%",
          color: title.length > 70 ? "orange" : "var(--muted)",
        }}
      >
        {title.length} / 80 caractères
      </small>

      {error && (
        <p id="task-error" className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TaskForm;
