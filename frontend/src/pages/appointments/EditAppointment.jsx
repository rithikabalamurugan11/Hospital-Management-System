import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Appointments.css";

function EditAppointment() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Get appointments from localStorage
  const appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

  // Find appointment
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
    <EditAppointmentForm
      appointment={appointment}
      appointments={appointments}
      navigate={navigate}
    />
  );
}


// ============================================
// EDIT APPOINTMENT FORM
// ============================================

function EditAppointmentForm({
  appointment,
  appointments,
  navigate,
}) {
  const [patient, setPatient] = useState(
    appointment.patient || ""
  );

  const [doctor, setDoctor] = useState(
    appointment.doctor || ""
  );

  const [date, setDate] = useState(
    appointment.date || ""
  );

  const [time, setTime] = useState(
    appointment.time || ""
  );

  const [reason, setReason] = useState(
    appointment.reason || ""
  );

  const [status, setStatus] = useState(
    appointment.status || "Scheduled"
  );

  const [error, setError] = useState("");

  // Update appointment
  const handleSubmit = (e) => {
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
      setError(
        "Please fill in all required fields."
      );

      return;
    }

    // Check duplicate appointment
    const duplicate = appointments.find(
      (item) =>
        item.id !== appointment.id &&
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

    // Update appointment
    const updatedAppointments =
      appointments.map((item) =>
        item.id === appointment.id
          ? {
              ...item,
              patient,
              doctor,
              date,
              time,
              reason,
              status,
            }
          : item
      );

    // Save
    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );

    alert("Appointment updated successfully!");

    navigate("/appointments");
  };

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

  return `${String(hours).padStart(2, "0")}:${String(
    minutes
  ).padStart(2, "0")}`;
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