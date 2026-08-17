import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Appointments.css";

function Appointments() {
  const navigate = useNavigate();

  const defaultAppointments = [
    {
      id: "A001",
      patient: "Rithika B",
      patientId: "P001",
      doctor: "Dr. Priya Sharma",
      doctorId: "D001",
      date: "2026-08-18",
      time: "10:00 AM",
      reason: "Regular Checkup",
      status: "Scheduled",
    },
    {
      id: "A002",
      patient: "Arun Kumar",
      patientId: "P002",
      doctor: "Dr. Arun Kumar",
      doctorId: "D002",
      date: "2026-08-18",
      time: "11:30 AM",
      reason: "Headache",
      status: "Scheduled",
    },
  ];

  const [appointments, setAppointments] = useState(() => {
    const saved =
      localStorage.getItem("appointments");

    if (saved) {
      return JSON.parse(saved);
    }

    localStorage.setItem(
      "appointments",
      JSON.stringify(defaultAppointments)
    );

    return defaultAppointments;
  });

  const [search, setSearch] = useState("");

  const filteredAppointments = appointments.filter(
    (appointment) =>
      appointment.patient
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      appointment.doctor
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      appointment.id
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const handleCancel = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    const updated = appointments.map(
      (appointment) =>
        appointment.id === id
          ? {
              ...appointment,
              status: "Cancelled",
            }
          : appointment
    );

    setAppointments(updated);

    localStorage.setItem(
      "appointments",
      JSON.stringify(updated)
    );
  };

  const handleView = (id) => {
    navigate(`/appointments/view/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/appointments/edit/${id}`);
  };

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

                filteredAppointments.map(
                  (appointment) => (

                    <tr
                      key={appointment.id}
                    >

                      {/* ID */}

                      <td>
                        <strong className="appointment-id">
                          {appointment.id}
                        </strong>
                      </td>

                      {/* PATIENT */}

                      <td>

                        <div className="appointment-person">

                          <div className="appointment-avatar">
                            {appointment.patient.charAt(0)}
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
                            appointment.status ===
                            "Cancelled"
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
                              visibility: "visible",
                              opacity: 1,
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
                              visibility: "visible",
                              opacity: 1,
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

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Appointments;