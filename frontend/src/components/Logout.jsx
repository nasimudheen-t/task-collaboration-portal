import { useNavigate } from "react-router-dom";
import "../styles/Logout.css";

export default function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    // Redirect to login
    navigate("/");
  };

  return (
    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  );
}