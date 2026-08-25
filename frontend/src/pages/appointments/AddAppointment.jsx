import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddAppointment.css";

function AddAppointment() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    date: "",
    time: "",
    reason: "",
  });

  // ===============================
  // LOAD PATIENTS AND DOCTORS
  // ===============================

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientsResponse, doctorsResponse] =
          await Promise.all([
            axios.get("http://localhost:8080/api/patients"),
            axios.get("http://localhost:8080/api/doctors"),
          ]);

        setPatients(patientsResponse.data);
        setDoctors(doctorsResponse.data);

      } catch (error) {
        console.error("Error loading patients/doctors:", error);

        alert(
          "Unable to connect to the backend. Please make sure Spring Boot is running."
        );
      }
    };

    fetchData();
  }, []);

  // ===============================
  // HANDLE INPUT
  // ===============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ===============================
  // CONVERT TIME
  // ===============================

  const convertTo12Hour = (time) => {
    if (!time) return "";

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

  // ===============================
  // BOOK APPOINTMENT
  // ===============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Required validation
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

    // Find patient
    const selectedPatient = patients.find(
      (patient) =>
        String(patient.id) === String(formData.patientId)
    );

    // Find doctor
    const selectedDoctor = doctors.find(
      (doctor) =>
        String(doctor.id) === String(formData.doctorId)
    );

    if (!selectedPatient) {
      alert("Please select a valid patient.");
      return;
    }

    if (!selectedDoctor) {
      alert("Please select a valid doctor.");
      return;
    }

    try {
      // ===============================
      // CHECK EXISTING APPOINTMENTS
      // ===============================

      const appointmentsResponse = await axios.get(
        "http://localhost:8080/api/appointments"
      );

      const existingAppointments =
        appointmentsResponse.data;

      // ===============================
      // DOCTOR DOUBLE BOOKING
      // ===============================

      const doctorAlreadyBooked =
        existingAppointments.some((appointment) => {

          return (
            String(appointment.doctorId) ===
              String(selectedDoctor.id) &&
            appointment.date === formData.date &&
            appointment.time ===
              convertTo12Hour(formData.time) &&
            appointment.status !== "Cancelled"
          );
        });

      if (doctorAlreadyBooked) {
        alert(
          `${selectedDoctor.name} already has an appointment at the selected date and time. Please choose another time.`
        );

        return;
      }

      // ===============================
      // PATIENT DOUBLE BOOKING
      // ===============================

      const patientAlreadyBooked =
        existingAppointments.some((appointment) => {

          return (
            String(appointment.patientId) ===
              String(selectedPatient.id) &&
            appointment.date === formData.date &&
            appointment.time ===
              convertTo12Hour(formData.time) &&
            appointment.status !== "Cancelled"
          );
        });

      if (patientAlreadyBooked) {
        alert(
          `${selectedPatient.name} already has an appointment at the selected date and time. Please choose another time.`
        );

        return;
      }

      // ===============================
      // CREATE APPOINTMENT
      // ===============================

      const newAppointment = {
        patient: selectedPatient.name,
        patientId: String(selectedPatient.id),

        doctor: selectedDoctor.name,
        doctorId: String(selectedDoctor.id),

        date: formData.date,

        time: convertTo12Hour(formData.time),

        reason: formData.reason.trim(),

        status: "Scheduled",
      };

      // ===============================
      // SEND TO SPRING BOOT
      // ===============================

      await axios.post(
        "http://localhost:8080/api/appointments",
        newAppointment
      );

      alert("Appointment booked successfully!");

      navigate("/appointments");

    } catch (error) {

      console.error(
        "Appointment booking error:",
        error
      );

      if (error.response) {

        console.error(
          "Backend response:",
          error.response.data
        );

        alert(
          `Failed to book appointment.\n\nBackend error: ${
            error.response.data?.message ||
            error.response.statusText ||
            "Unknown error"
          }`
        );

      } else if (error.request) {

        alert(
          "Unable to connect to the backend. Please make sure Spring Boot is running."
        );

      } else {

        alert(
          "Something went wrong while booking the appointment."
        );
      }
    }
  };

  return (
    <div className="add-appointment-page">

      {/* HEADER */}

      <div className="add-appointment-header">

        <div>

          <h2>Book New Appointment</h2>

          <p>
            Schedule an appointment for a patient
          </p>

        </div>

      </div>

      {/* FORM */}

      <div className="add-appointment-card">

        <form onSubmit={handleSubmit}>

          {/* PATIENT + DOCTOR */}

          <div className="form-row">

            {/* PATIENT */}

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
                onChange={handleChange}
                required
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

            {/* DOCTOR */}

            <div className="form-group">

              <label>
                Doctor *
              </label>

              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleChange}
                required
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

          {/* DATE + TIME */}

          <div className="form-row">

            {/* DATE */}

            <div className="form-group">

              <label>
                Appointment Date *
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

            </div>

            {/* TIME */}

            <div className="form-group">

              <label>
                Appointment Time *
              </label>

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* REASON */}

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
              required
            />

          </div>

          {/* BUTTONS */}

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