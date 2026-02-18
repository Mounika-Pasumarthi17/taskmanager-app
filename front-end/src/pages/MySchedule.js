import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TaskList from "../components/TaskList";
import { useNavigate } from "react-router-dom";

export default function MySchedule() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  return (
    <div className="layout">
      <Sidebar onLogout={logout}  setView={()=>{}}/>

      <div className="main-content">
        <Topbar />

        <div className="content-area">
          <h4>My Tasks</h4>
          <TaskList />
        </div>
      </div>
    </div>
  );
}
