import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskStats from "../components/TaskStats";
import CalendarView from "../components/CalendarView";
import { useState } from "react";
import './Dashboard.css';
// import { useNavigate } from "react-router-dom";


export default function Dashboard() {
  const [view, setView] = useState("dashboard"); 
  const [filterStatus, setFilterStatus] = useState("all"); // New: task filter
  // const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("fullname");
    localStorage.removeItem("email");
    window.location.href = "/auth";
  };
   // Wrapper to handle view changes
  const handleViewChange = (newView) => {
    setView(newView);
    // Reset filter to 'all' when navigating to My Tasks
    if (newView === "tasks") {
      setFilterStatus("all");
    }
  };
  return (
    <div className="dashboard-layout d-flex">
      <Sidebar onLogout={logout} setView={handleViewChange} activeView={view} />

      
<div className="main-wrapper flex-grow-1 d-flex flex-column">
        {/* Topbar */}
        <Topbar onLogout={logout} />
        <div className="content-area mt-4 d-flex flex-column align-items-center ">
          
          {view === "dashboard" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <TaskStats 
              setView={setView} 
              setFilterStatus={setFilterStatus} 
              activeFilter={filterStatus}
            />
            </div>
          )}

          {view === "create" && (
            <div className="card p-5 shadow-lg task-form-card mx-auto">
              <h3 className="mb-4 fw-bold text-primary">Create New Task</h3>
              <TaskForm />
            </div>
          )}

          {view === "tasks" && (
            <div className="card p-5 shadow-lg task-form-card mx-auto">
              <h3 className="mb-4 fw-bold text-primary">My Tasks</h3>
              <TaskList filterStatus={filterStatus} />
            </div>
          )}

          {view === "calendar" && <CalendarView />}
        </div>
      </div>
    </div>
  );
}
