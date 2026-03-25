import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import Button from "./Button";

/**
 * Navbar
 * - Links to all mini-project pages + portal.
 * - Dark mode toggle lives here.
 */
export default function Navbar({ darkMode, onToggleDarkMode }) {
  const linkBase =
    "rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-slate-100 dark:hover:bg-slate-900";
  const linkActive =
    "bg-slate-900 text-white hover:bg-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-100";

  const links = [
    { to: "/", label: "Home" },
    { to: "/counter", label: "1) Counter" },
    { to: "/todo", label: "2) Todo" },
    { to: "/registration-cards", label: "3) Registration" },
    { to: "/product-catalog", label: "4) Catalog" },
    { to: "/marks-table", label: "5) Marks" },
    { to: "/shop", label: "6) E-commerce" },
    { to: "/quiz", label: "7) Quiz" },
    { to: "/temperature", label: "8) Temperature" },
    { to: "/shopping-cart", label: "9) Cart" },
    { to: "/dashboard-tabs", label: "10) Dashboard" },
    { to: "/blog", label: "11) Blog" },
    { to: "/portal", label: "12) Portal" }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white dark:bg-slate-100 dark:text-slate-900">
            Uni
          </div>
          <div>
            <div className="text-sm font-semibold leading-5">React Lab Projects</div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              Vite • Tailwind • Router
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                [linkBase, isActive ? linkActive : "text-slate-700 dark:text-slate-200"].join(" ")
              }
              end={l.to === "/"}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onToggleDarkMode}>
            {darkMode ? "Light" : "Dark"} mode
          </Button>

          {/* Mobile menu: simple overflow scroll bar */}
          <div className="lg:hidden">
            <details className="relative">
              <summary className="cursor-pointer list-none rounded-xl px-3 py-2 text-sm font-medium ring-1 ring-slate-200 hover:bg-slate-50 dark:ring-slate-800 dark:hover:bg-slate-900">
                Menu
              </summary>
              <div className="absolute right-0 mt-2 w-[18rem] overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
                <nav className="max-h-[70vh] overflow-auto p-2">
                  {links.map((l) => (
                    <NavLink
                      key={l.to}
                      to={l.to}
                      className={({ isActive }) =>
                        [
                          "block rounded-xl px-3 py-2 text-sm transition",
                          isActive
                            ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                            : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
                        ].join(" ")
                      }
                      end={l.to === "/"}
                    >
                      {l.label}
                    </NavLink>
                  ))}
                </nav>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}

Navbar.propTypes = {
  darkMode: PropTypes.bool.isRequired,
  onToggleDarkMode: PropTypes.func.isRequired
};