import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCircle,
  LogOut,
  Briefcase,
} from "lucide-react";

function SideBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  const navItemClasses = (path) => `
    flex items-center gap-3 p-3 rounded-lg transition-all duration-200 font-medium
    ${
      isActive(path)
        ? "bg-[#FFF5F5] text-[#FF4D4D]"
        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
    }
  `;

  return (
    <div className="w-64 h-screen flex flex-col bg-white border-r border-gray-100 p-6 shadow-sm">
      <div className="mb-5 px-2">
        <h1 className="text-2xl bg-red-500 inline-block px-3 py-1 rounded-lg text-white font-semibold text-gray-800">
          Connect CRM
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        <Link to="/dashboard" className={navItemClasses("/dashboard")}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link to="/lead" className={navItemClasses("/lead")}>
          <Briefcase size={20} />
          <span>Leads</span>
        </Link>

        <Link to="/employee" className={navItemClasses("/employee")}>
          <Users size={20} />
          <span>Employee</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-3 text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors rounded-lg font-medium"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
        
      </nav>
    </div>
  );
}

export default SideBar;
