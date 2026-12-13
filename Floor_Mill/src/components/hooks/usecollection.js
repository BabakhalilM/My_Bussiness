// src/hooks/useCollection.js
import { useEffect, useState, useCallback } from "react";

const API = "http://localhost:5000/api";

const getToken = () => localStorage.getItem("adminToken");

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

export function useCollection(name) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API}/data/${name}`);
      if (!res.ok) throw new Error("Failed to load");
      setData(await res.json());
      console.log(`Loaded ${name} collection:`, data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    load();
  }, [load]);

  const update = async (id, patch) => {
    const res = await fetch(`${API}/data/${name}/${id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(patch),
    });
    if (!res.ok) throw new Error((await res.json()).error || "Update failed");
    const updated = await res.json();
    setData((prev) => prev.map((i) => (i.id === id ? updated : i)));
    return updated;
  };

  const create = async (item) => {
    const res = await fetch(`${API}/data/${name}`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(item),
    });
    if (!res.ok) throw new Error((await res.json()).error || "Create failed");
    const created = await res.json();
    setData((prev) => [...prev, created]);
    return created;
  };

  const remove = async (id) => {
    const res = await fetch(`${API}/data/${name}/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).error || "Delete failed");
    setData((prev) => prev.filter((i) => i.id !== id));
  };

  return { data, loading, error, reload: load, update, create, remove };
}

// ---------- shared upload helper ----------
export async function uploadImage(file) {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch(`${API}/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: fd,
  });
  if (!res.ok) throw new Error("Upload failed");
  const { url } = await res.json();
  return `http://localhost:5000${url}`; // full URL for <img src>
}