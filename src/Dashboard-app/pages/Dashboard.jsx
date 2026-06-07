import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const { logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {

    logout();

    navigate("/");
  };

  return (
    <div>

      <h1>Dashboard</h1>

      <p>Welcome User</p>

      <button
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>
  );
}

export default Dashboard;