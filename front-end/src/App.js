import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";


import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import MySchedule from "./pages/MySchedule";
import './index.css'

// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Protected Route
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Homepage */}
          <Route path="/" element={<Home />} />

          {/* Login / Register */}
          <Route path="/auth" element={<Auth setToken={setToken} />} />
          
          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

        <Route
          path="/myschedule"
          element={
            <ProtectedRoute>
              <MySchedule />
            </ProtectedRoute>
          }
        />


          {/* Redirect unknown routes */}
          <Route
            path="*"
            element={<Navigate to={token ? "/dashboard" : "/"} />}
          />
        </Routes>
      </BrowserRouter>

      {/* Toast messages */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored"/>
    </>
  );
}

export default App;
