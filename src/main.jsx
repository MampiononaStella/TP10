import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // <-- CETTE LIGNE DOIT ÊTRE LÀ !
import App from "./App.jsx";
import {TasksProvider} from "./state/TasksContext.jsx";
import {ThemeProvider} from "./state/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
       <TasksProvider>
         <App />
       </TasksProvider>
    </ThemeProvider>
  </StrictMode>
);