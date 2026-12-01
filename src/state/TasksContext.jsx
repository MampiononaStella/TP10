import { createContext, useContext, useEffect, useReducer, useState } from "react";
import { tasksReducer } from "./tasksReducer.js";
import Toast from "../components/Toast.jsx";

const STORAGE_KEY = "taskflow.tasks";
const TasksContext = createContext(null);

function init() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, init);
  const [lastDeleted, setLastDeleted] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function deleteWithUndo(id) {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return;
    setLastDeleted({ task: tasks[index], index });
    dispatch({ type: "deleted", id });
  }

  function handleUndo() {
    if (!lastDeleted) return;
    dispatch({
      type: "restored",
      task: lastDeleted.task,
      index: lastDeleted.index,
    });
    setLastDeleted(null);
  }

  return (
    <TasksContext.Provider value={{ tasks, dispatch, deleteWithUndo }}>
      {children}
      {lastDeleted && (
        <div className="app" style={{ paddingTop: 0 }}>
          <Toast
            message={`Tâche « ${lastDeleted.task.title} » supprimée.`}
            onUndo={handleUndo}
            onClose={() => setLastDeleted(null)}
          />
        </div>
      )}
    </TasksContext.Provider>
  );
}

// Hook personnalisé : point d'accès unique au contexte
// eslint-disable-next-line react-refresh/only-export-components
export function useTasks() {
  const ctx = useContext(TasksContext);
  if (ctx === null) {
    throw new Error("useTasks doit être utilisé à l’intérieur de <TasksProvider>");
  }
  return ctx;
}
