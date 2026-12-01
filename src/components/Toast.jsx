import { useEffect } from "react";

function Toast({ message, onUndo, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      className="card"
      role="status"
      aria-live="polite"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span>{message}</span>
      <button className="btn" onClick={onUndo}>
        Annuler
      </button>
    </div>
  );
}

export default Toast;
