import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/layout";

export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/assets")
      .then(res => setAssets(res.data ?? []))
      .catch(() => setError("Failed to load assets"));
  }, []);

  return (
    <Layout>
      <h2>Assets</h2>

      {error && <p>{error}</p>}

      {assets.length === 0 ? (
        <p>No assets found</p>
      ) : (
        assets.map(a => (
          <div key={a.id}>
            {a.name}
          </div>
        ))
      )}
    </Layout>
  );
}
