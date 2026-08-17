import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddAppointment.css";

function AddAppointment() {
  const navigate = useNavigate();

  // Get registered patients
  const patients =
    JSON.parse(localStorage.getItem("patients")) || [];

  // Get registered doctors
  const doctors =
    JSON.parse(localStorage.getItem("doctors")) || [];

  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    date: "",
    time: "",
    reason: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle patient selection
  const handlePatientChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      patientId: e.target.value,
    }));
  };

  // Handle doctor selection
  const handleDoctorChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      doctorId: e.target.value,
    }));
  };

  // Convert time such as "10:00 AM" to "10:00"
  const convertTo24Hour = (time) => {
    if (!time) return "";

    // If already in 24-hour format
    if (!time.includes("AM") && !time.includes("PM")) {
      return time;
    }

    const [timePart, modifier] = time.split(" ");

    let [hours, minutes] = timePart.split(":");

    hours = parseInt(hours, 10);

    if (modifier === "PM" && hours !== 12) {
      hours += 12;
    }

    if (modifier === "AM" && hours === 12) {
      hours = 0;
    }

    return `${String(hours).padStart(2, "0")}:${minutes}`;
  };

  // Convert "10:00" to "10:00 AM"
  const convertTo12Hour = (time) => {
    const [hours, minutes] = time.split(":");

    let hour = parseInt(hours, 10);

    const period = hour >= 12 ? "PM" : "AM";

    if (hour === 0) {
      hour = 12;
    } else if (hour > 12) {
      hour -= 12;
    }

    return `${String(hour).padStart(2, "0")}:${minutes} ${period}`;
  };

  // Book appointment
  const handleSubmit = (e) => {
    e.preventDefault();

    // Required field validation
    if (
      !formData.patientId ||
      !formData.doctorId ||
      !formData.date ||
      !formData.time ||
      !formData.reason.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    // Find selected patient
    const selectedPatient = patients.find(
      (patient) => patient.id === formData.patientId
    );

    // Find selected doctor
    const selectedDoctor = doctors.find(
      (doctor) => doctor.id === formData.doctorId
    );

    if (!selectedPatient) {
      alert("Please select a valid patient.");
      return;
    }

    if (!selectedDoctor) {
      alert("Please select a valid doctor.");
      return;
    }

    // Get existing appointments
    const savedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    /*
      ---------------------------------------
      DOCTOR DOUBLE-BOOKING CHECK
      ---------------------------------------
    */

    const doctorAlreadyBooked = savedAppointments.some(
      (appointment) => {
        const existingTime = convertTo24Hour(
          appointment.time
        );

        return (
          appointment.doctorId === selectedDoctor.id &&
          appointment.date === formData.date &&
          existingTime === formData.time &&
          appointment.status !== "Cancelled"
        );
      }
    );

    if (doctorAlreadyBooked) {
      alert(
        `${selectedDoctor.name} already has an appointment at the selected date and time. Please choose another time.`
      );

      return;
    }

    /*
      ---------------------------------------
      PATIENT DOUBLE-BOOKING CHECK
      ---------------------------------------
    */

    const patientAlreadyBooked = savedAppointments.some(
      (appointment) => {
        const existingTime = convertTo24Hour(
          appointment.time
        );

        return (
          appointment.patientId === selectedPatient.id &&
          appointment.date === formData.date &&
          existingTime === formData.time &&
          appointment.status !== "Cancelled"
        );
      }
    );

    if (patientAlreadyBooked) {
      alert(
        `${selectedPatient.name} already has an appointment at the selected date and time. Please choose another time.`
      );

      return;
    }

    /*
      ---------------------------------------
      CREATE NEW APPOINTMENT
      ---------------------------------------
    */

    const newAppointment = {
      id: `A${String(savedAppointments.length + 1).padStart(
        3,
        "0"
      )}`,

      patient: selectedPatient.name,

      patientId: selectedPatient.id,

      doctor: selectedDoctor.name,

      doctorId: selectedDoctor.id,

      date: formData.date,

      time: convertTo12Hour(formData.time),

      reason: formData.reason.trim(),

      status: "Scheduled",
    };

    /*
      ---------------------------------------
      SAVE APPOINTMENT
      ---------------------------------------
    */

    const updatedAppointments = [
      ...savedAppointments,
      newAppointment,
    ];

    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );

    alert("Appointment booked successfully!");

    // Go back to appointment list
    navigate("/appointments");
  };

  return (
    <div className="add-appointment-page">

      {/* ================= HEADER ================= */}

      <div className="add-appointment-header">

        <div>
          <h2>Book New Appointment</h2>

          <p>
            Schedule an appointment for a patient
          </p>
        </div>

      </div>

      {/* ================= FORM CARD ================= */}

      <div className="add-appointment-card">

        <form onSubmit={handleSubmit}>

          {/* ================= PATIENT & DOCTOR ================= */}

          <div className="form-row">

            {/* Patient */}

            <div className="form-group">

              <div className="patient-label-row">

                <label>
                  Patient *
                </label>

                <button
                  type="button"
                  className="register-patient-btn"
                  onClick={() =>
                    navigate("/patients/add")
                  }
                >
                  + Register New Patient
                </button>

              </div>

              <select
                name="patientId"
                value={formData.patientId}
                onChange={handlePatientChange}
              >

                <option value="">
                  Select Patient
                </option>

                {patients.length > 0 ? (

                  patients.map((patient) => (

                    <option
                      key={patient.id}
                      value={patient.id}
                    >
                      {patient.name} ({patient.id})
                    </option>

                  ))

                ) : (

                  <option disabled>
                    No patients registered
                  </option>

                )}

              </select>

            </div>

            {/* Doctor */}

            <div className="form-group">

              <label>
                Doctor *
              </label>

              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleDoctorChange}
              >

                <option value="">
                  Select Doctor
                </option>

                {doctors.length > 0 ? (

                  doctors.map((doctor) => (

                    <option
                      key={doctor.id}
                      value={doctor.id}
                    >
                      {doctor.name} -{" "}
                      {doctor.specialization}
                    </option>

                  ))

                ) : (

                  <option disabled>
                    No doctors registered
                  </option>

                )}

              </select>

            </div>

          </div>

          {/* ================= DATE & TIME ================= */}

          <div className="form-row">

            {/* Date */}

            <div className="form-group">

              <label>
                Appointment Date *
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />

            </div>

            {/* Time */}

            <div className="form-group">

              <label>
                Appointment Time *
              </label>

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />

            </div>

          </div>

          {/* ================= REASON ================= */}

          <div className="form-group">

            <label>
              Reason for Visit *
            </label>

            <textarea
              name="reason"
              placeholder="Enter reason for appointment"
              value={formData.reason}
              onChange={handleChange}
              rows="4"
            ></textarea>

          </div>

          {/* ================= BUTTONS ================= */}

          <div className="form-actions">

            <button
              type="button"
              className="back-btn"
              onClick={() =>
                navigate("/appointments")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="book-btn"
            >
              Book Appointment
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddAppointment;