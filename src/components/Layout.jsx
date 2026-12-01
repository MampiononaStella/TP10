import { NavLink, Outlet } from "react-router";
import { useTheme } from "../state/ThemeContext.jsx";

const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme === "dark" ? "app dark" : "app"}>
      <header className="header">
        <h1>TaskFlow</h1>
        <nav aria-label="Navigation principale">
          <NavLink to="/" end className={linkClass}>
            Accueil
          </NavLink>
          <NavLink to="/stats" className={linkClass}>
            Statistiques
          </NavLink>
          <NavLink to="/a-propos" className={linkClass}>
            À propos
          </NavLink>
          <button
            className="btn"
            style={{ marginLeft: "1rem" }}
            onClick={toggleTheme}
          >
            {theme === "light"
              ? "Passer en mode sombre"
              : "Passer en mode clair"}
          </button>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
