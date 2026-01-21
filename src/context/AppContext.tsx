import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

export type Theme = "light" | "dark";

export type User = {
  id: string;
  name: string;
  email: string;
  role: "student" | "teacher" | "admin";
};

type AppContextValue = {
  theme: Theme;
  toggleTheme: () => void;

  users: User[];
  selectedUserId: string | null;
  selectUser: (id: string) => void;
};

const defaultValue: AppContextValue = {
  theme: "light",
  toggleTheme: () => undefined,

  users: [],
  selectedUserId: null,
  selectUser: () => undefined,
};

const AppContext = createContext<AppContextValue>(defaultValue);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const users: User[] = useMemo(
    () => [
      { id: "u1", name: "Анна Коваль", email: "anna.koval@example.com", role: "student" },
      { id: "u2", name: "Олег Мельник", email: "oleg.melnyk@example.com", role: "teacher" },
      { id: "u3", name: "Катерина Шкурина", email: "kateryna.shkuryna@example.com", role: "admin" },
    ],
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const selectUser = useCallback((id: string) => {
    setSelectedUserId(id);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme,
      users,
      selectedUserId,
      selectUser,
    }),
    [theme, toggleTheme, users, selectedUserId, selectUser]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}
