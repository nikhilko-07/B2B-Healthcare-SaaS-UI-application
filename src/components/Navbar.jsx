import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth); 
      dispatch(logout()); 
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>Healthcare SaaS</h2>

      <div style={styles.links}>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/analytics" style={styles.link}>Analytics</Link>
        <Link to="/patients" style={styles.link}>Patients</Link>

        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#1976d2",
    color: "white",
  },

  logo: {
    margin: 0,
  },

  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  },

  logoutBtn: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#ff4d4f",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};