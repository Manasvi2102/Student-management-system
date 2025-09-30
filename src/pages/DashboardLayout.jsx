import React from "react";
import { Link, Outlet } from "react-router-dom";
import { FaUserGraduate, FaPlus, FaChartBar, FaSignOutAlt } from "react-icons/fa";

function DashboardLayout() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-600 to-purple-700 text-white flex flex-col">
        <div className="px-6 py-4 text-2xl font-bold border-b border-white/20">
          🎓 Dashboard
        </div>
        <nav className="flex-1 px-4 py-6 space-y-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition"
          >
            <FaChartBar /> Overview
          </Link>
          <Link
            to="/students"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition"
          >
            <FaUserGraduate /> Students
          </Link>
          <Link
            to="/add"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition"
          >
            <FaPlus /> Add Student
          </Link>
        </nav>
        <div className="p-4 border-t border-white/20">
          <button className="flex items-center gap-2 bg-red-500 w-full justify-center py-2 rounded-lg hover:bg-red-600 transition">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-700">Student Management System</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 font-medium">Welcome, Admin</span>
            <img
              src="https://ui-avatars.com/api/?name=Admin&background=6366f1&color=fff"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>

        {/* Outlet for child pages */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
