import { useState } from "react";
import { useTasks } from "../state/TasksContext.jsx";
import PriorityBadge from "./PriorityBadge.jsx";
import { Link } from "react-router";

function TaskItem({ task }) {
  const { dispatch, deleteWithUndo } = useTasks();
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
          aria-label={`Modifier le titre de « ${title} »`}
          autoFocus
        />
      ) : (
        <Link to={`/taches/${id}`} className="task-title">
          {title}
        </Link>
      )}

      {dueDate && (
        <small style={{ color: "var(--muted)" }}>
          {new Date(dueDate).toLocaleDateString("fr-FR")}
        </small>
      )}

      <PriorityBadge level={priority} />

      {!isEditing && (
        <button
          className="btn-icon"
          onClick={() => {
            setDraft(title);
            setIsEditing(true);
          }}
          aria-label={`Modifier « ${title} »`}
          title="Modifier"
        >
          ✎
        </button>
      )}

      <button
        className="btn-icon"
        onClick={() => deleteWithUndo(id)}
        aria-label={`Supprimer « ${title} »`}
        title="Supprimer"
      >
        ×
      </button>
    </li>
  );
}

export default TaskItem;
