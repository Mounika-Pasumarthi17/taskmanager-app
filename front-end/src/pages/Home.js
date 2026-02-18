import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to Task Manager</h1>
        <p className="subtitle">Manage your tasks efficiently and stay organized.</p>

        <div className="button-group">
          <Link to="/auth">
            <button className="primary-btn">Login </button>
          </Link>

          
        </div>
      </div>

      
    </div>
  );
}
