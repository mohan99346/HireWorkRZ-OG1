import { useState } from "react";
import "./Register.css";

function Register() {
  const [role, setRole] = useState("Null");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if(role=="null"){
        alert("Please choose Role")
        return
    }
    console.log("Role:", role, "Name:", name, "Email:", email, "Password:", password);
    // send register request to backend
  };

  return (
    <div className="auth-containere">
      <form className="auth-carde" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <div className="both-parts">
<div className="left-part">
        <label>Select Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
             <option value="null">Null</option>
          <option value="client">Client</option>
          <option value="freelancer">Freelancer</option>
        </select>

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <div className="password-containere">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create password"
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

        <label>Confirm Password</label>
        <div className="password-containere">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <span
            className="toggle-password"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button type="submit">Register</button>
        </div>
        
       
        <div className="right-part">
        <div className="divclassNameer">OR</div>

        <button type="button" className="google-btn">
          🔵 Continue with Google
        </button>
        <button type="button" className="github-btn">
          ⚫ Continue with GitHub
        </button>
        </div>
        </div>
        

        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Register;
