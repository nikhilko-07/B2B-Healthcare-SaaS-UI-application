import { useState } from "react";
import { showNotification } from "../utils/notification";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../services/firebase";
import { useDispatch } from "react-redux";
import { setUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

 const handleLogin = async () => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);

    dispatch(setUser(res.user));
    localStorage.setItem("user", JSON.stringify(res.user));

    showNotification("Login Successful", "Welcome back!");
    navigate("/dashboard");
  } catch (err) {
    showNotification("Login Failed", err.message);
  }
};

const handleRegister = async () => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);

    dispatch(setUser(res.user));
    localStorage.setItem("user", JSON.stringify(res.user)); 

    showNotification("Account Created", "Registration successful!");
    navigate("/dashboard");
  } catch (err) {
    showNotification("Error", err.message);
  }
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {isRegister ? "Create Account" : "Welcome Back"}
        </h2>

        <input
          style={styles.input}
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={styles.button}
          onClick={isRegister ? handleRegister : handleLogin}
        >
          {isRegister ? "Register" : "Login"}
        </button>

        <p
          onClick={() => setIsRegister(!isRegister)}
          style={styles.toggleText}
        >
          {isRegister
            ? "Already have an account? Login"
            : "Don't have an account? Register"}
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #1976d2, #42a5f5)",
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "300px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  title: {
    textAlign: "center",
    marginBottom: "10px",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
  },

  button: {
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    background: "#1976d2",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  toggleText: {
    textAlign: "center",
    color: "#1976d2",
    cursor: "pointer",
    fontSize: "14px",
  },
};