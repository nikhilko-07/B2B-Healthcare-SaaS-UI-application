import { useSelector } from "react-redux";

export default function Analytics() {
  const patients = useSelector((state) => state.patient.list);

  const totalPatients = patients.length;
  const activeCases = patients.filter(p => p.condition !== "Recovered").length;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Analytics Dashboard 📊</h2>

      <div style={styles.container}>
        <div style={styles.card}>
          <h3>Total Patients</h3>
          <p style={styles.value}>{totalPatients}</p>
        </div>

        <div style={styles.card}>
          <h3>Active Cases</h3>
          <p style={styles.value}>{activeCases}</p>
        </div>

        <div style={styles.card}>
          <h3>Recovered</h3>
          <p style={styles.value}>
            {totalPatients - activeCases}
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  value: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1976d2",
  },
};