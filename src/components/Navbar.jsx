import React from "react";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="h-20 w-full bg-blue-600 text-white py-3 px-6 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-semibold tracking-wide">Welcome</h1>

      <div className="flex items-center space-x-6">
        <div className="text-right">
          <p className="text-lg font-medium">{user?.name}</p>
          <p className="text-sm text-gray-200">{user?.email}</p>
        </div>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-white hover:text-black cursor-pointer px-3 py-1.5 rounded-lg text-sm transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
