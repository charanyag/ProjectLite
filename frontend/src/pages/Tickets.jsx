import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/layout";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [assets, setAssets] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assetId, setAssetId] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  
  useEffect(() => {
    fetchTickets();
    fetchAssets();
  }, []);

  const fetchTickets = async () => {
    const res = await api.get("/tickets");
    setTickets(res.data);
  };

  const fetchAssets = async () => {
    const res = await api.get("/assets");
    setAssets(res.data);
  };

  const createTicket = async () => {
    if (!title || !assetId) {
      alert("Title and Asset are required");
      return;
    }

    await api.post("/tickets", {
      title,
      description,
      assetId
    });

    setTitle("");
    setDescription("");
    setAssetId("");
    fetchTickets();
  };

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Tickets</h2>

      
      {(user?.role === "Engineer" || user?.role === "Technician") && (
        <div className="bg-white p-4 rounded shadow mb-6">
          <h3 className="font-semibold mb-3">Create Ticket</h3>

          <input
            className="border p-2 w-full mb-2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-2"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="border p-2 w-full mb-3"
            value={assetId}
            onChange={(e) => setAssetId(e.target.value)}
          >
            <option value="">Select Asset</option>
            {assets.map((asset) => (
              <option key={asset.id} value={asset.id}>
                {asset.name}
              </option>
            ))}
          </select>

          <button
            onClick={createTicket}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Submit Ticket
          </button>
        </div>
      )}
      <div className="space-y-4">
        {tickets.map((t) => (
          <div key={t.id} className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">{t.title}</h4>
            <p className="text-sm text-gray-600">{t.description}</p>
            <p className="text-xs mt-1">
              Asset: {t.asset?.name}
            </p>
            <span className="text-xs text-blue-600">
              Status: {t.status}
            </span>
          </div>
        ))}
      </div>
    </Layout>
  );
}
