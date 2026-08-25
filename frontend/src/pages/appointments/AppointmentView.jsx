import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./Appointments.css";

function AppointmentView() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Load appointment from Spring Boot / MySQL
  useEffect(() => {
    fetchAppointment();
  }, [id]);

  const fetchAppointment = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/appointments/${id}`
      );

      setAppointment(response.data);
    } catch (error) {
      console.error("Error loading appointment:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="appointments-page">
        <div className="appointments-header">
          <div>
            <h2>Loading Appointment...</h2>
            <p>
              Please wait while appointment details are loaded.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Appointment not found
  if (error || !appointment) {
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

  const status = appointment.status || "Scheduled";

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
              {status}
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
              className={`status ${status
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
            >
              {status}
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