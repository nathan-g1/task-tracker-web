import { useState, useEffect, useCallback } from "react";

const API_URL = "http://localhost:5182/api/Tasks";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  // New UX states
  const [error, setError] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [completingId, setCompletingId] = useState(null);

  const fetchTasks = useCallback(async (p = page, ps = pageSize) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}?page=${p}&pageSize=${ps}`);
      if (!res.ok) throw new Error(`Failed to fetch tasks (${res.status})`);
      const data = await res.json();
      setTasks(data.data);
      setTotalPages(data.totalPages);
      setPage(data.page);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  const addTask = async (title) => {
    setIsAdding(true);
    setError(null);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("Failed to add task");
      await fetchTasks();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to add task");
      throw err;
    } finally {
      setIsAdding(false);
    }
  };

  const completeTask = async (id) => {
    setCompletingId(id);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${id}/complete`, { method: "PUT" });
      if (!res.ok) throw new Error("Failed to complete task");
      await fetchTasks();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to complete task");
      throw err;
    } finally {
      setCompletingId(null);
    }
  };

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  return {
    tasks,
    loading,
    page,
    pageSize,
    totalPages,
    fetchTasks,
    addTask,
    completeTask,
    setPage,
    setPageSize,
    // exposed new states
    error,
    isAdding,
    completingId,
  };
}
