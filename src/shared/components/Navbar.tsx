import { Link, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, User, Home } from "lucide-react";
import { usePortfolioStore } from "#/core/store/portfolioStore";

export default function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;
  const isAdmin = usePortfolioStore((state) => state.isAdmin);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4 pointer-events-none">
      <div className="max-w-5xl mx-auto flex items-center justify-between glass-effect rounded-full px-6 py-3 pointer-events-auto shadow-2xl shadow-black/20">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight display-title flex items-center gap-2 group transition-all"
        >
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-teal-400 to-indigo-500 flex items-center justify-center p-1.5 shadow-lg group-hover:scale-110 transition-transform">
            <span className="text-slate-900 text-xs font-black">P</span>
          </div>
          <span className="hidden sm:block text-gradient">Patcharapong</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/"
            className={`nav-link flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${currentPath === "/" ? "is-active text-teal-400" : "text-slate-400"
              }`}
          >
            <Home size={16} className="sm:hidden" />
            <span className="hidden sm:block">Home</span>
          </Link>

          <Link
            to="/admin"
            className={`nav-link flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${currentPath === "/admin" ? "is-active text-teal-400" : "text-slate-400"
              }`}
          >
            {isAdmin ? <LayoutDashboard size={16} /> : <User size={16} />}
            <span className="hidden sm:block">Admin</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}