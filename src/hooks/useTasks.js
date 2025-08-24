import { useState, useEffect } from "react";

const API_URL = "http://localhost:5182/api/Tasks";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const fetchTasks = async (p = page, ps = pageSize) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}?page=${p}&pageSize=${ps}`);
      const data = await res.json();
      setTasks(data.data);
      setTotalPages(data.totalPages);
      setPage(data.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) throw new Error("Failed to add task");
    await fetchTasks();
  };

  const completeTask = async (id) => {
    const res = await fetch(`${API_URL}/${id}/complete`, { method: "PUT" });
    if (!res.ok) throw new Error("Failed to complete task");
    await fetchTasks();
  };

  useEffect(() => { fetchTasks(); }, [page, pageSize]);

  return { tasks, loading, page, pageSize, totalPages, fetchTasks, addTask, completeTask, setPage, setPageSize };
}
