import React from "react";
import { useAppContext } from "../context/AppContext";

function UserListComponent() {
  const { users, selectedUserId, selectUser } = useAppContext();

  return (
    <div className="card">
      <h2>Список користувачів</h2>
      <ul className="list">
        {users.map((u) => (
          <li key={u.id}>
            <button
              className={`listItem ${selectedUserId === u.id ? "active" : ""}`}
              onClick={() => selectUser(u.id)}
            >
              {u.name} <span className="muted">({u.role})</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="muted">
        Натисни на користувача — вибір збережеться в контексті без пропсів.
      </p>
    </div>
  );
}

export const UserList = React.memo(UserListComponent);
