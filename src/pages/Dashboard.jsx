import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { setPatients } from "../features/patientSlice";
import { patients as mockData } from "../utils/mockData";

export default function Dashboard() {
  const dispatch = useDispatch();
  const patients = useSelector((state) => state.patient.list);

  useEffect(() => {
    if (patients.length === 0) {
      dispatch(setPatients(mockData));
    }
  }, [dispatch, patients.length]);

  const totalPatients = patients.length;
  const activeCases = patients.filter(
    (p) => p.condition !== "Recovered"
  ).length;
  const recovered = totalPatients - activeCases;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard</h1>
          <p style={styles.subtitle}>
            Welcome to Healthcare SaaS 👋
          </p>
        </div>
      </div>

      <div style={styles.grid}>
        <StatCard title="Total Patients" value={totalPatients} />
        <StatCard title="Active Cases" value={activeCases} />
        <StatCard title="Recovered" value={recovered} />
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Quick Overview</h2>
        <p style={styles.sectionText}>
          Manage patients, track analytics, and monitor healthcare data efficiently.
        </p>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.value}>{value}</p>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#f4f6f8",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "25px",
  },

  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "600",
  },

  subtitle: {
    color: "#666",
    marginTop: "5px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
    textAlign: "center",
    transition: "transform 0.2s ease",
  },

  cardTitle: {
    marginBottom: "10px",
    color: "#444",
  },

  value: {
    fontSize: "30px",
    fontWeight: "bold",
    color: "#1976d2",
  },

  section: {
    background: "#fff",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },

  sectionTitle: {
    marginBottom: "10px",
  },

  sectionText: {
    color: "#555",
  },
};