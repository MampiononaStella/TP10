import { useState, useEffect } from "react";
import { useTasks } from "../state/TasksContext.jsx";
import { useTheme } from "../state/ThemeContext.jsx";
import Compteur from "../components/Compteur.jsx";
import Header from "../components/Header.jsx";
import Card from "../components/Card.jsx";
import FilterBar from "../components/FilterBar.jsx";
import TaskList from "../components/TaskList.jsx";
import Footer from "../components/Footer.jsx";
import Button from "../components/Button.jsx";
import TaskForm from "../components/TaskForm.jsx";
import Suggestions from "../components/Suggestions.jsx";

const PRIORITY_ORDER = { haute: 1, normale: 2, basse: 3 };

function App() {
  const { tasks, dispatch } = useTasks();
  const { theme } = useTheme();
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("none");
  const [search, setSearch] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Recherche avec temporisation (300 ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(search.trim().toLowerCase());
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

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

      <Compteur />
      <TaskForm />

      <Card title="Mes tâches">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher une tâche..."
          aria-label="Rechercher une tâche"
          style={{
            width: "100%",
            marginBottom: "0.75rem",
            boxSizing: "border-box",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <FilterBar current={filter} onChange={setFilter} counts={counts} />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Trier les tâches"
          >
            <option value="none">Tri par défaut</option>
            <option value="priority">Priorité (haute d’abord)</option>
            <option value="alpha">Ordre alphabétique</option>
          </select>
        </div>

        <TaskList tasks={sortedTasks} />
      </Card>

      <Suggestions
        tasks={tasks}
        onPick={(title) =>
          dispatch({
            type: "added",
            id: crypto.randomUUID(),
            title,
            priority: "normale",
          })
        }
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

      <Footer
        remaining={counts.active}
        doneCount={counts.done}
        onClearDone={() => dispatch({ type: "clearedDone" })}
      />
    </main>
  );
}

export default App;
