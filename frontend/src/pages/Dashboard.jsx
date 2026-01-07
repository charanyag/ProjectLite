import { Link } from "react-router-dom";
import Layout from "../components/layout";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-2">
        Welcome, {user?.email}
      </h2>

      <p className="text-gray-600 mb-6">
        Role: <span className="font-semibold">{user?.role}</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Assets */}
        <Link
          to="/assets"
          className="bg-white p-6 rounded shadow hover:shadow-md"
        >
          <h3 className="text-lg font-semibold mb-2">Assets</h3>
          <p className="text-sm text-gray-600">
            Manage and view lab equipment
          </p>
        </Link>

        {/* Tickets */}
        <Link
          to="/tickets"
          className="bg-white p-6 rounded shadow hover:shadow-md"
        >
          <h3 className="text-lg font-semibold mb-2">Tickets</h3>
          <p className="text-sm text-gray-600">
            Track issues & maintenance
          </p>
        </Link>

        {/* Chatbot */}
        <Link
          to="/chatbot"
          className="bg-white p-6 rounded shadow hover:shadow-md"
        >
          <h3 className="text-lg font-semibold mb-2">Chatbot</h3>
          <p className="text-sm text-gray-600">
            Query system using natural language
          </p>
        </Link>
      </div>
    </Layout>
  );
}
