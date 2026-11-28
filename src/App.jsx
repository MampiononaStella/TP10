import { useState, useEffect } from "react";
import Compteur from "./components/Compteur.jsx";
import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";
import FilterBar from "./components/FilterBar.jsx";
import TaskList from "./components/TaskList.jsx";
import Footer from "./components/Footer.jsx";
import Button from "./components/Button.jsx";
import TaskForm from "./components/TaskForm.jsx";
import Suggestions from "./components/Suggestions.jsx";

const INITIAL_TASKS = [
  { id: "1", title: "Réviser le cours d’IHM", priority: "haute", done: false },
  { id: "2", title: "Coder le TP React", priority: "normale", done: false },
  { id: "3", title: "Rendre le rapport", priority: "basse", done: true },
];

const STORAGE_KEY = "taskflow.tasks";
const PRIORITY_ORDER = { haute: 1, normale: 2, basse: 3 };

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("none"); // "none" | "priority" | "alpha"
  const [theme, setTheme] = useState("light");
  const [search, setSearch] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Sauvegarde automatique dans localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Recherche avec temporisation (300 ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(search.trim().toLowerCase());
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function addTask(title, priority, dueDate = "") {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      priority,
      dueDate,
      done: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  function editTask(id, newTitle) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  // Données dérivées
  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.done).length,
    done: tasks.filter((t) => t.done).length,
  };

  // Titre de l'onglet du navigateur
  useEffect(() => {
    document.title =
      counts.active > 0 ? `(${counts.active}) TaskFlow` : "TaskFlow";
  }, [counts.active]);

  const visibleTasks = tasks.filter((t) => {
    const matchesFilter =
      filter === "active" ? !t.done : filter === "done" ? t.done : true;
    const matchesSearch = t.title.toLowerCase().includes(debouncedQuery);
    return matchesFilter && matchesSearch;
  });

  // Tri sur une copie du tableau visibleTasks
  const sortedTasks = [...visibleTasks].sort((a, b) => {
    if (sortBy === "priority") {
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    }
    if (sortBy === "alpha") {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  return (
    <main className={theme === "dark" ? "app dark" : "app"}>
      <Header title="TaskFlow" subtitle="Organisez vos journées" />

      <div style={{ marginBottom: "1rem" }}>
        <button className="btn" onClick={toggleTheme}>
          {theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
        </button>
      </div>

      <Compteur />
      <TaskForm onAdd={addTask} />

      <Card title="Mes tâches">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher une tâche..." aria-label="Rechercher une tâche"
          style={{ width: "100%", marginBottom: "0.75rem", boxSizing: "border-box", }}/>

        <div
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", }}>
          <FilterBar current={filter} onChange={setFilter} counts={counts} />

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Trier les tâches">
            <option value="none">Tri par défaut</option>
            <option value="priority">Priorité (haute d’abord)</option>
            <option value="alpha">Ordre alphabétique</option>
          </select>
        </div>

        <TaskList tasks={sortedTasks} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask}/>
      </Card>

      <Suggestions
        tasks={tasks}
        onPick={(title) => addTask(title, "normale")}
      />

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <Button variant="primary" onClick={() => alert("Principal")}>
          Principal
        </Button>
        <Button variant="secondary" onClick={() => alert("Secondaire")}>
          Secondaire
        </Button>
        <Button variant="danger" onClick={() => alert("Danger")}>
          Supprimer
        </Button>
      </div>

      <Footer remaining={counts.active} doneCount={counts.done} onClearDone={clearDone} />
    </main>
  );
}

export default App;
