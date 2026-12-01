import { createContext, useContext, useEffect, useReducer } from "react";
import { tasksReducer } from "./tasksReducer.js";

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

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TasksContext.Provider value={{ tasks, dispatch }}>
      {children}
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
