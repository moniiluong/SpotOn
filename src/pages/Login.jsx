import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="login-container">
      <form className="login-card">
        <h2>Login</h2>

        <label>Email</label>
        <input type="email" placeholder="you@example.com" />

        <label>Password</label>
        <input type="password" placeholder="••••••••" />

        <Link type="submit" to="/user" > Sign In</Link>
        
        {/* <button type="submit">Sign In</button> */}

        <p className="signup-text">
          Don’t have an account? <span>Sign up</span>
        </p>
      </form>
    </div>
  );
}
