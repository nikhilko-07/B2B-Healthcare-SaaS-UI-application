import { useDispatch, useSelector } from "react-redux";
import { toggleView, setPatients } from "../features/patientSlice";
import { patients } from "../utils/mockData";
import { useEffect } from "react";
import { showNotification } from "../utils/notification";
export default function Patients() {
  const dispatch = useDispatch();
  const { list, view } = useSelector((state) => state.patient);

  useEffect(() => {
  dispatch(setPatients(patients));

  showNotification("Patients Loaded ", "Patient data loaded successfully");
}, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <div style={styles.header}>
        <h2>Patient Details</h2>

        <button style={styles.toggleBtn} onClick={() => dispatch(toggleView())}>
          {view === "grid" ? "Switch to List" : "Switch to Grid"}
        </button>
      </div>


      <div
        style={
          view === "grid"
            ? styles.gridContainer
            : styles.listContainer
        }
      >
        {list.map((p) => (
          <div
            key={p.id}
            style={view === "grid" ? styles.card : styles.listCard}
          >
            <h3 style={{ marginBottom: "8px" }}>{p.name}</h3>
            <p><strong>Age:</strong> {p.age}</p>
            <p><strong>Condition:</strong> {p.condition}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  toggleBtn: {
    padding: "8px 16px",
    background: "#1976d2",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },

  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  listCard: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    background: "#f9f9f9",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
};