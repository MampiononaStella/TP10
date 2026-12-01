import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // <-- CETTE LIGNE DOIT ÊTRE LÀ !
import App from "./App.jsx";
import { TasksProvider } from "./state/TasksContext.jsx";
import { ThemeProvider } from "./state/ThemeContext.jsx";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <TasksProvider>
          <App />
        </TasksProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
