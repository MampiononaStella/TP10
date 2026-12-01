import { useTasks } from "../state/TasksContext.jsx";
import PriorityBadge from "../components/PriorityBadge.jsx";

function StatsPage() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const rate = total > 0 ? Math.round((done / total) * 100) : 0;

  const haute = tasks.filter((t) => t.priority === "haute").length;
  const normale = tasks.filter((t) => t.priority === "normale").length;
  const basse = tasks.filter((t) => t.priority === "basse").length;

  return (
    <section className="card">
      <h2>Statistiques</h2>
      <p>Nombre total de tâches : {total}</p>
      <p>Taux d’achèvement : {rate}% ({done} / {total})</p>

      <h3>Répartition par priorité</h3>
      <ul>
        <li>
          <PriorityBadge level="haute" /> : {haute}
        </li>
        <li>
          <PriorityBadge level="normale" /> : {normale}
        </li>
        <li>
          <PriorityBadge level="basse" /> : {basse}
        </li>
      </ul>
    </section>
  );
}

export default StatsPage;
