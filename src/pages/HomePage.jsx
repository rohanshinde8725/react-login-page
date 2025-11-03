import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"; 

export default function HomePage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/");

    const decoded = JSON.parse(atob(token)); 
    if (decoded.exp < Date.now()) {
      localStorage.removeItem("token");
      navigate("/");
    } else {
      setUser(decoded);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="h-screen bg-green-50 overflow-y-hidden">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)]">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h1 className="text-3xl font-semibold mb-4">
            Welcome, {user.name}
          </h1>
          <p className="text-gray-700 mb-2">Email: {user.email}</p>
          <p className="text-gray-700 mb-4">Mobile: {user.mobile}</p>
        </div>
      </div>
    </div>
  );
}