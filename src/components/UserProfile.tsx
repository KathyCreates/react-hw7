
import React, { useMemo } from "react";
import { useAppContext } from "../context/AppContext";

function UserProfileComponent() {
  const { users, selectedUserId, theme } = useAppContext();

  const selectedUser = useMemo(
    () => users.find((u) => u.id === selectedUserId) ?? null,
    [users, selectedUserId]
  );

  return (
    <div className="card">
      <h2>Профіль</h2>

      {!selectedUser ? (
        <p className="muted">Користувача не вибрано. Вибери зі списку зліва.</p>
      ) : (
        <div className="profile">
          <div>
            <div className="label">Імʼя</div>
            <div className="value">{selectedUser.name}</div>
          </div>
          <div>
            <div className="label">Email</div>
            <div className="value">{selectedUser.email}</div>
          </div>
          <div>
            <div className="label">Роль</div>
            <div className="value">{selectedUser.role}</div>
          </div>
          <div>
            <div className="label">Поточна тема (з контексту)</div>
            <div className="value">{theme}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export const UserProfile = React.memo(UserProfileComponent);
