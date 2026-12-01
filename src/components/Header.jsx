import { useTheme } from "../state/ThemeContext.jsx";

function Header({ title, subtitle }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
      <button className="btn" onClick={toggleTheme}>
        {theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
      </button>
    </header>
  );
}

export default Header;
