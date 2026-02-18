import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './AuthPage.css'

function Auth({ setToken }) {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isRegister) {
      const fullname = e.target.fullname.value.trim();
      const email = e.target.email.value.trim();
      const password = e.target.password.value;
      const confirmPassword = e.target.confirmPassword.value;

      if (!fullname || !email || !password || !confirmPassword) {
        setError("All fields are required");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fullname, email, password }),
        });

        if (!res.ok) {
          const text = await res.text();
          setError(text);
          return;
        }

        // switch to login after successful registration
        setIsRegister(false);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Something went wrong. Please try again.");
      }

    } else {
      const email = e.target.email.value.trim();
      const password = e.target.password.value;

      if (!email || !password) {
        setError("All fields are required");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
          const text = await res.text();
          setError(text);
          return;
        }

        const data = await res.json();
        localStorage.setItem("token", data.token);
        const resUser = await fetch("http://localhost:5000/api/auth/me", {
  headers: { Authorization: `Bearer ${data.token}` }
});
const userData = await resUser.json();
localStorage.setItem("fullname", userData.fullname);
localStorage.setItem("email", userData.email);
setToken(data.token);
        setToken(data.token);
        navigate("/dashboard");

      } catch (err) {
        console.error(err);
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center">
      <div className="auth-card shadow-lg" >
        <h3 className="text-center mb-3 auth-title">
          {isRegister ? "Sign Up" : "Sign In"}
        </h3>

        {error && (
          <div className="alert alert-danger py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <input
                type="text"
                name="fullname"
                placeholder="Full Name"
                className="form-control auth-input"
                required
              />
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control auth-input"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control auth-input"
            required
          />

          {isRegister && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              className="form-control auth-input"
              required
            />
          )}

          <button className="btn btn-primary w-100 mt-2" type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p className="text-center mt-3">
          {isRegister ? "Already have an account?" : "Don't have an account?"}
          <button
            className="btn btn-link p-0 ms-1"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;





