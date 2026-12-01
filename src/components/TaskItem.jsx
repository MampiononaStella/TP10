import { useState } from "react";
import { useTasks } from "../state/TasksContext.jsx";
import PriorityBadge from "./PriorityBadge.jsx";

function TaskItem({ task }) {
  const { dispatch } = useTasks();
  const { id, title, priority = "normale", done = false, dueDate } = task;
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      const clean = draft.trim();
      if (clean.length >= 3) {
        dispatch({ type: "edited", id, title: clean });
        setIsEditing(false);
      }
    } else if (e.key === "Escape") {
      setDraft(title);
      setIsEditing(false);
    }
  }

  return (
    <li className={done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={done}
        onChange={() => dispatch({ type: "toggled", id })}
        aria-label={`Marquer « ${title} » comme terminée`}
      />

      {isEditing ? (
        <input
          className="task-title"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          className="task-title"
          onDoubleClick={() => {
            setDraft(title);
            setIsEditing(true);
          }}
        >
          {title}
        </span>
      )}

      {dueDate && (
        <small style={{ color: "var(--muted)" }}>
          {new Date(dueDate).toLocaleDateString("fr-FR")}
        </small>
      )}

      <PriorityBadge level={priority} />
      <button
        className="btn-icon"
        onClick={() => dispatch({ type: "deleted", id })}
        aria-label={`Supprimer « ${title} »`}
        title="Supprimer"
      >
        ×
      </button>
    </li>
  );
}

export default TaskItem;
