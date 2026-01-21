import React from "react";
import { useAppContext } from "../context/AppContext";

function ThemeToggleComponent() {
  const { theme, toggleTheme } = useAppContext();

  return (
    <button className="btn" onClick={toggleTheme}>
      Тема: <b>{theme}</b> (натисни, щоб змінити)
    </button>
  );
}

export const ThemeToggle = React.memo(ThemeToggleComponent);
