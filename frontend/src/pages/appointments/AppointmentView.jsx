import { useNavigate, useParams } from "react-router-dom";
import "./Appointments.css";

function AppointmentView() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Get appointments from localStorage
  const appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

  // Find selected appointment
  const appointment = appointments.find(
    (item) => String(item.id) === String(id)
  );

  // Appointment not found
  if (!appointment) {
    return (
      <div className="appointments-page">

        <div className="appointments-header">
          <div>
            <h2>Appointment Not Found</h2>
            <p>
              The requested appointment does not exist.
            </p>
          </div>
        </div>

        <button
          className="add-appointment-btn"
          onClick={() => navigate("/appointments")}
        >
          ← Back to Appointments
        </button>

      </div>
    );
  }

  return (
    <div className="appointments-page">

      {/* Header */}
      <div className="appointments-header">

        <div>
          <h2>Appointment Details</h2>
          <p>
            View appointment information
          </p>
        </div>

        <button
          className="add-appointment-btn"
          onClick={() => navigate("/appointments")}
        >
          ← Back to Appointments
        </button>

      </div>

      {/* Appointment Card */}
      <div className="appointments-card">

        <div className="appointment-details-header">

          <div className="appointment-details-icon">
            📅
          </div>

          <div>
            <h2>
              Appointment #{appointment.id}
            </h2>

            <p>
              {appointment.status || "Scheduled"}
            </p>
          </div>

        </div>

        {/* Details */}
        <div className="appointment-details-grid">

          <div className="appointment-detail-item">
            <span>Appointment ID</span>
            <strong>
              {appointment.id}
            </strong>
          </div>

          <div className="appointment-detail-item">
            <span>Patient</span>
            <strong>
              {appointment.patient}
            </strong>
          </div>

          <div className="appointment-detail-item">
            <span>Doctor</span>
            <strong>
              {appointment.doctor}
            </strong>
          </div>

          <div className="appointment-detail-item">
            <span>Date</span>
            <strong>
              {appointment.date}
            </strong>
          </div>

          <div className="appointment-detail-item">
            <span>Time</span>
            <strong>
              {appointment.time}
            </strong>
          </div>

          <div className="appointment-detail-item">
            <span>Reason</span>
            <strong>
              {appointment.reason || "Not specified"}
            </strong>
          </div>

          <div className="appointment-detail-item">
            <span>Status</span>

            <strong
              className={`status ${
                (appointment.status || "Scheduled")
                  .toLowerCase()
                  .replace(/\s+/g, "-")
              }`}
            >
              {appointment.status || "Scheduled"}
            </strong>

          </div>

          {appointment.notes && (
            <div className="appointment-detail-item full-width">
              <span>Notes</span>
              <strong>
                {appointment.notes}
              </strong>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default AppointmentView;