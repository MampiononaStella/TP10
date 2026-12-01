import { useParams, useNavigate, Link } from "react-router";
import { useTasks } from "../state/TasksContext.jsx";
import PriorityBadge from "../components/PriorityBadge.jsx";

function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, dispatch } = useTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <section>
        <h2>Tâche introuvable</h2>
        <p>Cette tâche n’existe pas ou a été supprimée.</p>
        <Link to="/">Retour à la liste</Link>
      </section>
    );
  }

  function handleDelete() {
    dispatch({ type: "deleted", id });
    navigate("/"); // retour à l'accueil après suppression
  }

  return (
    <section className="card">
      <h2>{task.title}</h2>
      <p>
        Priorité : <PriorityBadge level={task.priority} />
      </p>
      <p>Statut : {task.done ? "Terminée" : "À faire"}</p>
      <button onClick={() => dispatch({ type: "toggled", id })}>
        {task.done ? "Marquer à faire" : "Marquer terminée"}
      </button>
      <button className="btn btn-danger" onClick={handleDelete}>
        Supprimer
      </button>
      <p>
        <Link to="/">← Retour</Link>
      </p>
    </section>
  );
}

export default TaskDetailPage;
