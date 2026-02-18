import { useEffect, useState,useCallback } from "react";
import TaskDetails from "./TaskDetails";
import "./TaskList.css";

export default function TaskList({ filterStatus="all" }) {
  const [tasks, setTasks] = useState([]);
  const [editTaskId, setEditTaskId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    status: "pending",
    due_date: "",
    priority:"medium"
  });
  const [search, setSearch] = useState("");
  // const [filter, setFilter] = useState("all");
   const [selectedTask, setSelectedTask] = useState(null);

  const token = localStorage.getItem("token");

   const fetchTasks = useCallback(async () => {
  try {
    const res = await fetch("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    setTasks(data);
  } catch (error) {
    console.error("Error fetching tasks:", error);
  }
}, [token]);



useEffect(() => { if(token) fetchTasks(); }, [fetchTasks, token]);

  // Delete task
  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchTasks();
  };

  // Start editing
  const startEdit = (task) => {
    setEditTaskId(task.id);
   setEditData({
  title: task.title,
  description: task.description || "",
  status: task.status || "pending",
  due_date: task.due_date
  ? task.due_date.split("T")[0]
  : "",
  priority: task.priority || "medium" 
});

  };

  // Save update
  const saveEdit = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(editData)
    });

    setEditTaskId(null);
    fetchTasks();
  };
const filteredTasks = tasks.filter((t)=> 
    t.title.toLowerCase().includes(search.toLowerCase()) && 
    (filterStatus === "all" ? true : t.status === filterStatus)
  );
const priorityColor = (p) => p === "high" ? "danger" : p === "medium" ? "warning" : "success";

if (selectedTask) {
    return <TaskDetails task={selectedTask} goBack={() => setSelectedTask(null)} />;
  }

// Function to mark a task as completed
const markCompleted = async (taskId) => {
  const task = tasks.find(t => t.id === taskId);
  if (!task || task.status === "completed") return; // already completed

  const updatedTask = { ...task, status: "completed" };

  try {
    await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(updatedTask)
    });
    fetchTasks(); // refresh list
  } catch (error) {
    console.error("Error marking task completed:", error);
  }
};


return (
    <div className="tasklist-container">
       {/* Search + Filter */}
      <div className="d-flex mb-3 gap-2">
        <input
          type="text"
          placeholder="Search tasks..."
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
      </div>
      
      {/* Task Cards */}

      {filteredTasks.map(task => (
  <div key={task.id} className="task-card border rounded  p-2 mb-2 d-flex justify-content-between align-items-center">

    {editTaskId === task.id ? (
      // ================= EDIT MODE =================
      <div className="d-flex flex-column flex-grow-1 gap-2">
        <input
          className="form-control"
          value={editData.title}
          onChange={e => setEditData({ ...editData, title: e.target.value })}
          placeholder="Title"
        />

        <textarea
          className="form-control "
          value={editData.description}
          onChange={e => setEditData({ ...editData, description: e.target.value })}
          placeholder="Description"
        />

       
        <div className="d-flex gap-2">
                <select className="form-select" value={editData.status} onChange={e => setEditData({ ...editData, status: e.target.value })}>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <select className="form-select" value={editData.priority} onChange={e => setEditData({ ...editData, priority: e.target.value })}>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
               
              </div>
        <input
          type="date"
          className="form-control "
          value={editData.due_date || ""}
          onChange={e => setEditData({ ...editData, due_date: e.target.value })}
        />

        {/* Save + Cancel Side by Side */}
        <div className="d-flex gap-2 mt-2">
          <button
            className="btn btn-success btn-sm"
            onClick={() => saveEdit(task.id)}
          >
            💾 Save
          </button>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setEditTaskId(null)}
          >
            ✖ Cancel
          </button>
        </div>
      </div>
    ) : (
      // ================= NORMAL VIEW =================
      <div className="d-flex justify-content-between align-items-center">
      
         <div className="d-flex align-items-center gap-3 flex-grow-1"  style={{ cursor: "pointer" }}
                onClick={() => setSelectedTask(task)} >
                <span className="fw-semibold" style={{
          textDecoration: task.status === "completed" ? "line-through" : "none",
          color: task.status === "completed" ? "#6c757d" : "inherit",
        }}>{task.title}</span>{" "}
                <span className={`badge bg-${priorityColor(task.priority)} ms-2`}>{task.priority}</span>
                <span className={`badge bg-${task.status === 'completed' ? 'success' : task.status === 'in-progress' ? 'info' : 'warning'} ms-2`}>{task.status}</span>
        </div>

        {/* EDIT + DELETE BUTTONS */}
        <div className="d-flex gap-2 ms-3">
          <button className="btn btn-sm btn-outline-warning" onClick={(e) =>{
          e.stopPropagation(); 
          startEdit(task);
        }}> ✏ Edit </button>
          <button className="btn btn-sm btn-outline-danger" onClick={(e) =>{e.stopPropagation(); deleteTask(task.id);}}> 🗑 Delete </button>
          {task.status !== "completed" && (
  <button
    className="btn btn-sm btn-success"
    onClick={(e) => {
      e.stopPropagation(); // prevent opening TaskDetails
      markCompleted(task.id);
    }}
  >
    ✅ Complete
  </button>
)}
        </div>
      </div>
    )}

  </div>
))}


    </div>
  );
}
