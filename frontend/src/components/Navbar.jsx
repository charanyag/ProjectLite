import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      
      <h1 className="text-xl font-bold text-blue-600">
        LabTrack 
      </h1>

      <div className="flex items-center gap-6">
        <Link
          to="/dashboard"
          className="text-gray-700 hover:text-blue-600"
        >
          Dashboard
        </Link>

        <Link
          to="/assets"
          className="text-gray-700 hover:text-blue-600"
        >
          Assets
        </Link>

        <Link
          to="/tickets"
          className="text-gray-700 hover:text-blue-600"
        >
          Tickets
        </Link>

        <Link
          to="/chatbot"
          className="text-gray-700 hover:text-blue-600"
        >
          Chatbot
        </Link>

        
        {user && (
          <span className="text-sm text-gray-500">
            {user.email} ({user.role})
          </span>
        )}

        
        <button
          onClick={logout}
          className="text-red-600 hover:text-red-700 text-sm"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
