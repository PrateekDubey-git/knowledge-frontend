import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        📚 KnowledgeHub
      </Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        {user && (
          <Link to="/create" style={styles.link}>
            New Article
          </Link>
        )}
        {user && (
          <Link to="/dashboard" style={styles.link}>
            My Articles
          </Link>
        )}
        {user ? (
          <button onClick={handleLogout} style={styles.btn}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 32px",
    background: "#1e1e2e",
    color: "#fff",
  },
  logo: {
    color: "#7c6af7",
    fontWeight: "bold",
    fontSize: "20px",
    textDecoration: "none",
  },
  links: { display: "flex", gap: "20px", alignItems: "center" },
  link: { color: "#fff", textDecoration: "none", fontSize: "15px" },
  btn: {
    background: "#7c6af7",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Navbar;
