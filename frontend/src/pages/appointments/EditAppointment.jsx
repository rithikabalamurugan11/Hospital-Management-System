import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./Appointments.css";

function EditAppointment() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [appointment, setAppointment] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("Scheduled");

  // Load appointment from Spring Boot / MySQL
  useEffect(() => {
    fetchAppointment();
  }, [id]);

  const fetchAppointment = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/appointments/${id}`
      );

      const data = response.data;

      setAppointment(data);
      setPatient(data.patient || "");
      setDoctor(data.doctor || "");
      setDate(data.date || "");
      setTime(data.time || "");
      setReason(data.reason || "");
      setStatus(data.status || "Scheduled");

      // Load all appointments for duplicate checking
      const allAppointmentsResponse = await axios.get(
        "http://localhost:8080/api/appointments"
      );

      setAppointments(allAppointmentsResponse.data);

    } catch (error) {
      console.error("Error loading appointment:", error);
      setError("Unable to load appointment.");
    } finally {
      setLoading(false);
    }
  };

  // Update appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Basic validation
    if (
      !patient ||
      !doctor ||
      !date ||
      !time ||
      !reason
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    // Check duplicate appointment
    const duplicate = appointments.find(
      (item) =>
        String(item.id) !== String(appointment.id) &&
        item.doctor === doctor &&
        item.date === date &&
        item.time === time &&
        item.status !== "Cancelled"
    );

    if (duplicate) {
      setError(
        "This doctor already has an appointment at this date and time."
      );
      return;
    }

    try {
      await axios.put(
        `http://localhost:8080/api/appointments/${id}`,
        {
          ...appointment,
          patient,
          doctor,
          date,
          time,
          reason,
          status,
        }
      );

      alert("Appointment updated successfully!");

      navigate("/appointments");

    } catch (error) {
      console.error(
        "Error updating appointment:",
        error
      );

      setError(
        "Failed to update appointment. Please try again."
      );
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
          onClick={() =>
            navigate("/appointments")
          }
        >
          ← Back to Appointments
        </button>

      </div>
    );
  }

  return (
    <div className="appointments-page">

      {/* HEADER */}

      <div className="appointments-header">

        <div>
          <h2>Edit Appointment</h2>

          <p>
            Update appointment #{appointment.id}
          </p>
        </div>

        <button
          className="add-appointment-btn"
          onClick={() =>
            navigate("/appointments")
          }
        >
          ← Back to Appointments
        </button>

      </div>

      {/* FORM */}

      <div className="appointments-card">

        <form
          onSubmit={handleSubmit}
          style={{
            padding: "10px",
          }}
        >

          {/* Error */}

          {error && (
            <div
              style={{
                background: "#fee2e2",
                color: "#991b1b",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "20px",
                fontWeight: "600",
              }}
            >
              {error}
            </div>
          )}

          {/* Patient */}

          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Patient
            </label>

            <input
              type="text"
              value={patient}
              onChange={(e) =>
                setPatient(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            />

          </div>

          {/* Doctor */}

          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Doctor
            </label>

            <input
              type="text"
              value={doctor}
              onChange={(e) =>
                setDoctor(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            />

          </div>

          {/* Date */}

          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            />

          </div>

          {/* Time */}

          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Time
            </label>

            <input
              type="time"
              value={convertToTimeInput(time)}
              onChange={(e) =>
                setTime(
                  convertToDisplayTime(
                    e.target.value
                  )
                )
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            />

          </div>

          {/* Reason */}

          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Reason
            </label>

            <input
              type="text"
              value={reason}
              onChange={(e) =>
                setReason(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            />

          </div>

          {/* Status */}

          <div
            style={{
              marginBottom: "25px",
            }}
          >

            <label>
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            >

              <option value="Scheduled">
                Scheduled
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Cancelled">
                Cancelled
              </option>

              <option value="Pending">
                Pending
              </option>

            </select>

          </div>

          {/* Buttons */}

          <div
            style={{
              display: "flex",
              gap: "12px",
            }}
          >

            <button
              type="submit"
              className="add-appointment-btn"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/appointments")
              }
              style={{
                padding: "12px 20px",
                border: "1px solid #cbd5e1",
                background: "white",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}


// ============================================
// TIME CONVERSION FUNCTIONS
// ============================================

function convertToTimeInput(time) {
  if (!time) return "";

  const parts = time.split(" ");

  if (parts.length !== 2) {
    return time;
  }

  const timePart = parts[0];
  const modifier = parts[1];

  let [hours, minutes] =
    timePart.split(":").map(Number);

  if (modifier === "PM" && hours !== 12) {
    hours += 12;
  }

  if (modifier === "AM" && hours === 12) {
    hours = 0;
  }

  return `${String(hours).padStart(
    2,
    "0"
  )}:${String(minutes).padStart(2, "0")}`;
}


function convertToDisplayTime(time) {
  if (!time) return "";

  let [hours, minutes] =
    time.split(":").map(Number);

  const modifier =
    hours >= 12 ? "PM" : "AM";

  hours = hours % 12;

  if (hours === 0) {
    hours = 12;
  }

  return `${String(hours).padStart(
    2,
    "0"
  )}:${String(minutes).padStart(
    2,
    "0"
  )} ${modifier}`;
}


export default EditAppointment;