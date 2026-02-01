import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";


const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!agree) {
      toast.error("Please accept terms & conditions");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/register", {
        name,
        email,
        password,
      });

      toast.success("Registration successful");
      navigate("/login");
    } catch (err) {
      toast.error("Registration failed");
    }
  };

  return (
    <div className="register-page">
      <h1 className="register-title">
        Ecommerce Account Registration Services
      </h1>

      <div className="register-card">
        {/* LEFT FORM */}
        <div className="register-form">
          <h2>Sign up</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-box">
              <span>👤</span>
              <input
                type="text"
                placeholder="Your Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-box">
              <span>📧</span>
              <input
                type="email"
                placeholder="Your Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-box">
              <span>🔒</span>
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="input-box">
              <span>🔑</span>
              <input
                type="password"
                placeholder="Repeat your password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <label className="terms">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              I agree all statements in{" "}
              <span>Terms of service</span>
            </label>

            <button type="submit">REGISTER</button>
          </form>
        </div>

        {/* RIGHT IMAGE */}
        <div className="register-image">
          <img
            src="https://i.pinimg.com/736x/3a/97/62/3a9762ab1ffea4406fc790eb23972e62.jpg"
            alt="register"
          />
        </div>
      </div>
    </div>
  );
};

export default Register;
