import { NavLink } from "react-router-dom";
import { Brain } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">

     
        <div className="flex items-center gap-2">
          <Brain className="text-cyan-400 w-6 h-6 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
          <span className="text-lg font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            MindGuard AI
          </span>
        </div>

      
        <div className="flex items-center gap-2 bg-slate-900/50 p-1 rounded-full border border-slate-800">

          <NavItem to="/">Home</NavItem>
          <NavItem to="/dashboard">Dashboard</NavItem>
          <NavItem to="/about">About</NavItem>
        </div>
      </div>
    </nav>
  );
}


function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-5 py-2 text-sm rounded-full transition-all duration-300 ${
          isActive
            ? "bg-cyan-500/20 text-cyan-400 shadow-inner"
            : "text-gray-400 hover:text-white hover:bg-slate-800"
        }`
      }
    >
      {children}
    </NavLink>
  );
}
