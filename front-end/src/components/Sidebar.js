import "./Sidebar.css";
import React,{ useEffect,useState } from "react";
export default function Sidebar({ onLogout, setView,activeView }) {
  // Dynamic user info from localStorage
  const [user, setUser] = useState({ fullname: "John Doe", email: "user@example.com" });
  
useEffect(() => {
    const fullname = localStorage.getItem("fullname");
    const email = localStorage.getItem("email");

    setUser({
      fullname: fullname || "John Doe",
      email: email || "user@example.com",
    });
  }, []);
  // Menu items
  const menuItems = [
    { name: "Dashboard", key: "dashboard" },
    { name: "Create New Task", key: "create" },
    { name: "My Tasks", key: "tasks" },
    { name: "Calendar", key: "calendar" },
  ];

  return (
    <div className="sidebar d-flex flex-column p-3">
      {/* User Info */}
      
      <div className="sidebar-user ">
        <div className="avatar ">
          {user.fullname.charAt(0).toUpperCase()}
        </div>
        
      </div>

      {/* Menu */}
      <div className="menu flex-grow-1">
        {menuItems.map((item) => (
          <button
            key={item.key}
            className={`btn-sidebar ${activeView === item.key ? "active" : ""}`}
            onClick={() => setView && setView(item.key)}
          >
            {item.name}
          </button>
          
        ))}
      </div>

      {/* Logout */}
      <button className="btn btn-danger mt-auto" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

