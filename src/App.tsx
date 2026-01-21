import { ThemeToggle } from "./components/ThemeToggle";
import { UserList } from "./components/UserList";
import { UserProfile } from "./components/UserProfile";
import { useAppContext } from "./context/AppContext";

export default function App() {
  const { theme } = useAppContext();

  return (
    <div className={`app ${theme}`}>
      <header className="header">
        <h1>Context Demo (Vite + React + TS)</h1>
        <ThemeToggle />
      </header>

      <main className="grid">
        <section>
          <UserList />
        </section>
        <section>
          <UserProfile />
        </section>
      </main>

      <footer className="footer muted">
        Дані передаються через Context (useContext), без пропсів між рівнями.
      </footer>
    </div>
  );
}
