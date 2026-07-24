import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "admin@omnicore.ai" && password === "admin123") {
      localStorage.setItem("role", "admin");
      navigate("/admin");
      return;
    }

    if (email === "user@omnicore.ai" && password === "user123") {
      localStorage.setItem("role", "user");
      navigate("/user");
      return;
    }

    alert("Invalid Email or Password");
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>OmniCore AI Login</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}