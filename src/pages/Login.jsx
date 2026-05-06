import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const handleLogin = () => {

    const user = {
      username: "admin",
      role: "admin"
    };

    localStorage.setItem("user", JSON.stringify(user));

    navigate("/dashboard");
  };

  return (
    <div style={{ padding: "40px" }}>

      <h1>CRM Login</h1>

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;