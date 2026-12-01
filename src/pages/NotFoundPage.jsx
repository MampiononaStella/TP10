import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="card">
      <h2>404 — Page introuvable</h2>
      <p>L’adresse demandée ne correspond à aucune page de TaskFlow.</p>
      <Link to="/">Retour à l’accueil</Link>
    </section>
  );
}

export default NotFoundPage;
