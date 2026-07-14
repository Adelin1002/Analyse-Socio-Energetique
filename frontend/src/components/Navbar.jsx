import { Link, NavLink } from "react-router-dom";
import {
  Home,
  Globe,
  BarChart3,
  Network,
  MapPinned,
} from "lucide-react";

const navItems = [
  {
    name: "Accueil",
    path: "/",
    icon: Home,
  },
  {
    name: "Pays",
    path: "/countries",
    icon: Globe,
  },
  {
    name: "Indicateurs",
    path: "/indicators",
    icon: BarChart3,
  },
  {
    name: "Résultats",
    path: "/cluster-results",
    icon: Network,
  },
  {
    name: "Affectations",
    path: "/country-clusters",
    icon: MapPinned,
  },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 font-bold text-xl text-blue-700"
        >
          <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-lg shadow-md">
            📊
          </div>

          <div className="flex flex-col">
            <span>Clustering AFD</span>
            <span className="text-xs text-gray-500 font-normal">
              Analyse des données
            </span>
          </div>
        </Link>

        {/* Menu */}
        <nav className="flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                <Icon size={18} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}