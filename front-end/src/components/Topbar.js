import React, { useState, useRef, useEffect } from "react";

export default function Topbar({ onLogout }) {
  const fullname = localStorage.getItem("fullname") || "User";
  const firstName = fullname.split(" ")[0];
  const firstLetter = firstName.charAt(0).toUpperCase();
  const email = localStorage.getItem("email") || "";
  

  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="topbar d-flex justify-content-between align-items-center px-4 py-2"
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Left: Logo */}
      <div className="d-flex align-items-center gap-2">
        <div
          className="logo-icon d-flex justify-content-center align-items-center"
          style={{
            width: "36px",
            height: "36px",
            backgroundColor: "#0d6efd",
            color: "white",
            fontWeight: "bold",
            borderRadius: "6px",
            fontSize: "18px",
            textTransform: "uppercase",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          TM
        </div>
        <span style={{ fontSize: "18px", fontWeight: "600", color: "#333" }}>
          TaskManager
        </span>
      </div>

      {/* Right: User Info */}
      <div
        className="d-flex align-items-center position-relative"
        ref={profileRef}
        style={{ cursor: "pointer" }}
      >
        <div
          className="d-flex align-items-center gap-2"
          onClick={() => setShowProfile(!showProfile)}
        >
          <span style={{ fontSize: "18px", color: "#6c757d" }}>
            Hello, {firstName} 
          </span>
          <div
            className="avatar d-flex justify-content-center align-items-center fw-bold"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              backgroundColor: "#6c757d",
              color: "white",
              textTransform: "uppercase",
              fontSize: "14px",
              transition: "transform 0.2s ease",
            }}
          >
            {firstLetter}
          </div>
        </div>

        {/* Dropdown opens downward */}
        <div
          className="profile-dropdown position-absolute shadow rounded"
          style={{
            backgroundColor: "#fff",
            width: "220px",
            top: "100%",
            right: 0,
            marginTop: "8px",
            border: "1px solid #e0e0e0",
            overflow: "hidden",
            maxHeight: showProfile ? "250px" : "0px",
            opacity: showProfile ? 1 : 0,
            transition: "all 0.3s ease",
            zIndex: 100,
          }}
        >
          <div
            style={{
              padding: showProfile ? "12px 16px" : "0px",
              transition: "padding 0.3s ease",
            }}
          >
            <div className="d-flex align-items-center mb-3 gap-2">
              <div
                className="avatar d-flex justify-content-center align-items-center fw-bold"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#6c757d",
                  color: "white",
                  fontSize: "16px",
                }}
              >
                {firstLetter}
              </div>
              <div className="d-flex flex-column">
                <span className="fw-semibold">{fullname}</span>
                <span className="text-muted" style={{ fontSize: "16px" }}>
                  {email}
                </span>
               
              </div>
            </div>
           
          </div>
        </div>
      </div>
    </div>
  );
}
