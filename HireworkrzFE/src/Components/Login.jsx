import { useState } from "react";
import "../Styles/Login.css";

function Login() {
  const [role, setRole] = useState("Null");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
     if(role=="null"){
        alert("Please choose Role")
        return
    }
    console.log("Role:", role, "Email:", email, "Password:", password);
    // send login request to backend
  };

  return (
    <div className="auth-box">
      <form className="auth-atta" onSubmit={handleSubmit}>
        <h2> Welcome Back to HireworkRZ</h2>

        <label>Select Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
           <option value="null">Null</option> 
          <option value="client">Client</option>
          <option value="freelancer">Freelancer</option>
        </select>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <div className="password-container">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button type="submit">Login</button>

        <div className="divider">OR</div>

        <button type="button" className="google-btn">
          🔵 Continue with Google
        </button>
        <button type="button" className="github-btn">
          ⚫ Continue with GitHub
        </button>

        <p>
          Don’t have an account? <a href="/register">Register</a>
        </p>
      </form>
    </div>
  );
}

export default Login;
