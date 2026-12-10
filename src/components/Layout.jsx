import { NavLink, Outlet } from 'react-router-dom';
import { Button } from './ui';
import { useTheme } from '../context/ThemeContext';

export default function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
          <NavLink to="/" className="mr-auto text-lg font-semibold">
            frontend-lab
          </NavLink>
          <NavLink
            to="/users"
            onMouseEnter={() => import('../pages/Users.jsx')}
            className="text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-primary"
          >
            Users
          </NavLink>
          <NavLink
            to="/login"
            className="text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-primary"
          >
            Login
          </NavLink>
          <Button variant="ghost" onClick={toggleTheme}>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </Button>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4 md:p-8">
        <Outlet />
      </main>
    </>
  );
}
