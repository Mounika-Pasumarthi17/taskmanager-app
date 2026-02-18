import { useEffect, useState } from "react";
import "./TaskStats.css";

export default function TaskStats({ setView, setFilterStatus }) {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    inProgress: 0,
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/tasks", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();

        const total = data.length;
        const completed = data.filter(t => t.status === "completed").length;
        const pending = data.filter(t => t.status === "pending").length;
        const inProgress = data.filter(t => t.status === "in-progress").length;

        setStats({ total, completed, pending, inProgress });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, [token]);

  const handleClick = (status) => {
    setFilterStatus(status); // send filter to TaskList
    setView("tasks");        // switch to tasks view
  };

  return (
    <div className="task-stats-container d-flex flex-wrap gap-3 justify-content-center">
      <button className="stat-card total" onClick={() => handleClick("all")}>
        <h5>Total Tasks</h5>
        <h2>{stats.total}</h2>
      </button>

      <button className="stat-card completed" onClick={() => handleClick("completed")}>
        <h5>Completed</h5>
        <h2>{stats.completed}</h2>
      </button>

      <button className="stat-card pending" onClick={() => handleClick("pending")}>
        <h5>Pending</h5>
        <h2>{stats.pending}</h2>
      </button>

      <button className="stat-card in-progress" onClick={() => handleClick("in-progress")}>
        <h5>In Progress</h5>
        <h2>{stats.inProgress}</h2>
      </button>
    </div>
  );
}
