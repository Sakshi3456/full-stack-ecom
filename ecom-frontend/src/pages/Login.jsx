import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { login } = useContext(AuthContext); // ✅ ADD THIS

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // loginUser returns response.data directly
      const data = await loginUser({ email, password });

      // store auth data
      login(data.token, data.role);
      localStorage.setItem("email", data.email);
      localStorage.setItem("name", data.name);

      // redirect after login
      if (data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/"); // ✅ HOME PAGE
      }
    } catch (err) {
      console.error("LOGIN ERROR 👉", err);
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* LEFT SIDE */}
        <div className="login-left">
          <h2>
            Simplify management <br />
            With our dashboard.
          </h2>
          <p>
            Simplify your e-commerce management with our
            user-friendly admin dashboard.
          </p>

          <img
            src="https://cdn3d.iconscout.com/3d/premium/thumb/login-page-6334548-5230172.png"
            alt="login"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <h2>Welcome Back</h2>
          <p className="subtitle">Please login to your account</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <div className="divider">
            <span>or login with</span>
          </div>

          <div className="social-login">
            <button className="google">Google</button>
            <button className="facebook">Facebook</button>
          </div>

          <p className="register-link">
            Don’t have an account? <a href="/register">Register</a>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;







