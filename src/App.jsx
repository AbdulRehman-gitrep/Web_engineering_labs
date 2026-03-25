import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useLocalStorage } from "./hooks/uselocalstorage";

import Home from "./pages/Home";
import Counter from "./pages/Counter";
import Todo from "./pages/Todo";
import RegistrationCards from "./pages/RegistrationCards";
import ProductCatalog from "./pages/ProductCatalog";
import MarksTable from "./pages/MarksTable";
import Ecommerce from "./Features/Ecommerce/Ecommerce";
import Quiz from "./pages/Quiz";
import Temperature from "./pages/Temperature";
import ShoppingCart from "./pages/ShoppingCart";
import DashboardTabs from "./pages/DashboardTabs";
import Blog from "./Features/Blog/Blog";
import NotFound from "./pages/NotFound";
import UniversityPortal from "./Features/Portal/UniversityPortal";

export default function App() {
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);

  // Apply/remove the "dark" class on <html> for Tailwind dark mode.
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="min-h-dvh">
        <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode((v) => !v)} />

        <main className="mx-auto max-w-6xl px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/counter" element={<Counter />} />
            <Route path="/todo" element={<Todo />} />
            <Route path="/registration-cards" element={<RegistrationCards />} />
            <Route path="/product-catalog" element={<ProductCatalog />} />
            <Route path="/marks-table" element={<MarksTable />} />

            {/* 6) Multi-page e-commerce with nested routes under /shop */}
            <Route path="/shop/*" element={<Ecommerce />} />

            <Route path="/quiz" element={<Quiz />} />
            <Route path="/temperature" element={<Temperature />} />
            <Route path="/shopping-cart" element={<ShoppingCart />} />

            <Route path="/dashboard-tabs" element={<DashboardTabs />} />

            {/* 11) Blog with nested routes */}
            <Route path="/blog/*" element={<Blog />} />

            {/* 12) University Portal with nested routes */}
            <Route path="/portal/*" element={<UniversityPortal />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 text-sm text-slate-600 dark:text-slate-300">
            Built with React + Vite + Tailwind. Remember: state is immutable, coffee is optional (debatable).
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}