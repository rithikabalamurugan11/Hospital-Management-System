import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Appointments.css";

function Appointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH APPOINTMENTS
  // ==========================================

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Fetching appointments from backend...");

      const response = await axios.get(
        "http://localhost:8080/api/appointments"
      );

      console.log("Appointments received:", response.data);

      setAppointments(response.data);

    } catch (error) {
      console.error("Error fetching appointments:", error);

      setError(
        "Unable to load appointments. Please make sure Spring Boot is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch appointments when page opens
  useEffect(() => {
    fetchAppointments();
  }, []);

  // ==========================================
  // SEARCH
  // ==========================================

  const filteredAppointments = appointments.filter((appointment) => {
    const patient = String(appointment.patient || "").toLowerCase();
    const doctor = String(appointment.doctor || "").toLowerCase();
    const id = String(appointment.id || "").toLowerCase();

    const searchText = search.toLowerCase();

    return (
      patient.includes(searchText) ||
      doctor.includes(searchText) ||
      id.includes(searchText)
    );
  });

  // ==========================================
  // CANCEL
  // ==========================================

  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      const appointment = appointments.find(
        (item) => item.id === id
      );

      if (!appointment) return;

      await axios.put(
        `http://localhost:8080/api/appointments/${id}`,
        {
          ...appointment,
          status: "Cancelled",
        }
      );

      alert("Appointment cancelled successfully.");

      fetchAppointments();

    } catch (error) {
      console.error("Cancel appointment error:", error);

      alert("Unable to cancel appointment.");
    }
  };

  // ==========================================
  // VIEW
  // ==========================================

  const handleView = (id) => {
    navigate(`/appointments/view/${id}`);
  };

  // ==========================================
  // EDIT
  // ==========================================

  const handleEdit = (id) => {
    navigate(`/appointments/edit/${id}`);
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="appointments-page">

        <div className="appointments-header">

          <div>
            <h2>Appointments</h2>
            <p>Manage patient appointments</p>
          </div>

        </div>

        <div
          style={{
            padding: "40px",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          Fetching appointments...
        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="appointments-page">

      {/* HEADER */}

      <div className="appointments-header">

        <div>
          <h2>Appointments</h2>

          <p>
            Manage patient appointments
          </p>
        </div>

        <button
          className="add-appointment-btn"
          onClick={() =>
            navigate("/appointments/add")
          }
        >
          + Book Appointment
        </button>

      </div>

      {/* ERROR */}

      {error && (
        <div
          style={{
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "8px",
            fontWeight: "600",
          }}
        >
          {error}
        </div>
      )}

      {/* SEARCH */}

      <div className="appointments-toolbar">

        <div className="search-box">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search by patient, doctor or appointment ID..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="appointment-count">

          Total Appointments:{" "}

          <strong>
            {appointments.length}
          </strong>

        </div>

      </div>

      {/* TABLE */}

      <div className="appointments-card">

        <div className="table-wrapper">

          <table className="appointments-table">

            <thead>

              <tr>
                <th>Appointment ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredAppointments.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="no-appointments"
                  >
                    No appointments found.
                  </td>

                </tr>

              ) : (

                filteredAppointments.map((appointment) => (

                  <tr key={appointment.id}>

                    {/* ID */}

                    <td>

                      <strong className="appointment-id">

                        A
                        {String(
                          appointment.id
                        ).padStart(3, "0")}

                      </strong>

                    </td>

                    {/* PATIENT */}

                    <td>

                      <div className="appointment-person">

                        <div className="appointment-avatar">

                          {String(
                            appointment.patient || "?"
                          ).charAt(0)}

                        </div>

                        <div>

                          <strong>
                            {appointment.patient}
                          </strong>

                          <small>
                            {appointment.patientId}
                          </small>

                        </div>

                      </div>

                    </td>

                    {/* DOCTOR */}

                    <td>

                      <div>

                        <strong>
                          {appointment.doctor}
                        </strong>

                        <small>
                          {appointment.doctorId}
                        </small>

                      </div>

                    </td>

                    {/* DATE */}

                    <td>
                      {appointment.date}
                    </td>

                    {/* TIME */}

                    <td>
                      {appointment.time}
                    </td>

                    {/* REASON */}

                    <td>
                      {appointment.reason}
                    </td>

                    {/* STATUS */}

                    <td>

                      <span
                        className={
                          appointment.status === "Cancelled"
                            ? "cancelled-status"
                            : "scheduled-status"
                        }
                      >
                        {appointment.status}
                      </span>

                    </td>

                    {/* ACTIONS */}

                    <td>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          minWidth: "160px",
                        }}
                      >

                        {/* VIEW */}

                        <button
                          type="button"
                          onClick={() =>
                            handleView(
                              appointment.id
                            )
                          }
                          title="View Appointment"
                          style={{
                            display: "flex",
                            width: "40px",
                            height: "40px",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "#e0f2fe",
                            border: "1px solid #38bdf8",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "18px",
                          }}
                        >
                          👁️
                        </button>

                        {/* EDIT */}

                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(
                              appointment.id
                            )
                          }
                          title="Edit Appointment"
                          style={{
                            display: "flex",
                            width: "40px",
                            height: "40px",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "#fef3c7",
                            border: "1px solid #f59e0b",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "18px",
                          }}
                        >
                          ✏️
                        </button>

                        {/* CANCEL */}

                        <button
                          type="button"
                          onClick={() =>
                            handleCancel(
                              appointment.id
                            )
                          }
                          disabled={
                            appointment.status ===
                            "Cancelled"
                          }
                          title="Cancel Appointment"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background:
                              appointment.status ===
                              "Cancelled"
                                ? "#e5e7eb"
                                : "#fee2e2",
                            color:
                              appointment.status ===
                              "Cancelled"
                                ? "#6b7280"
                                : "#b91c1c",
                            border: "none",
                            borderRadius: "6px",
                            padding: "10px 12px",
                            cursor:
                              appointment.status ===
                              "Cancelled"
                                ? "not-allowed"
                                : "pointer",
                            fontWeight: "600",
                          }}
                        >
                          {appointment.status ===
                          "Cancelled"
                            ? "Cancelled"
                            : "Cancel"}
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Appointments;