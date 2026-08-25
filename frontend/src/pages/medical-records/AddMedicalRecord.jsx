import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddMedicalRecord.css";

function AddMedicalRecord() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    diagnosis: "",
    symptoms: "",
    treatment: "",
    prescription: "",
    date: "",
    notes: "",
  });

  // Load patients and doctors from backend
  useEffect(() => {
    const loadData = async () => {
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
          "Unable to load patients or doctors. Please make sure the backend is running."
        );
      } finally {
        setLoadingData(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.patientId ||
      !formData.doctorId ||
      !formData.diagnosis ||
      !formData.symptoms ||
      !formData.treatment ||
      !formData.prescription ||
      !formData.date
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const selectedPatient = patients.find(
      (patient) =>
        String(patient.id) === String(formData.patientId)
    );

    const selectedDoctor = doctors.find(
      (doctor) =>
        String(doctor.id) === String(formData.doctorId)
    );

    if (!selectedPatient) {
      alert("Selected patient not found.");
      return;
    }

    if (!selectedDoctor) {
      alert("Selected doctor not found.");
      return;
    }

    const medicalRecord = {
      patient: selectedPatient.name,
      patientId: String(selectedPatient.id),

      doctor: selectedDoctor.name,
      doctorId: String(selectedDoctor.id),

      diagnosis: formData.diagnosis,
      symptoms: formData.symptoms,
      treatment: formData.treatment,
      prescription: formData.prescription,

      date: formData.date,
      notes: formData.notes,
    };

    try {
      setLoading(true);

      console.log(
        "Sending medical record:",
        medicalRecord
      );

      const response = await axios.post(
        "http://localhost:8080/api/medical-records",
        medicalRecord,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log(
        "Medical record saved:",
        response.data
      );

      alert(
        "Medical record added successfully!"
      );

      navigate("/medical-records");

    } catch (error) {
      console.error(
        "Error saving medical record:",
        error
      );

      if (error.response) {
        console.error(
          "Backend response:",
          error.response.data
        );

        alert(
          `Failed to save medical record.\nServer error: ${error.response.status}`
        );
      } else if (error.request) {
        alert(
          "Cannot connect to backend. Please make sure Spring Boot is running on port 8080."
        );
      } else {
        alert(
          "Error: " + error.message
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-medical-record-page">

      {/* Header */}
      <div className="add-medical-record-header">

        <div>
          <h2>Add Medical Record</h2>

          <p>
            Create a new medical record for a patient
          </p>
        </div>

      </div>

      {/* Form Card */}
      <div className="add-medical-record-card">

        <form onSubmit={handleSubmit}>

          {/* Patient & Doctor */}
          <div className="form-row">

            {/* Patient */}
            <div className="form-group">

              <label>
                Patient *
              </label>

              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                required
                disabled={loadingData}
              >

                <option value="">
                  {loadingData
                    ? "Loading patients..."
                    : "Select Patient"}
                </option>

                {patients.map((patient) => (

                  <option
                    key={patient.id}
                    value={patient.id}
                  >
                    {patient.name} (P
                    {String(patient.id).padStart(3, "0")})
                  </option>

                ))}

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
                onChange={handleChange}
                required
                disabled={loadingData}
              >

                <option value="">
                  {loadingData
                    ? "Loading doctors..."
                    : "Select Doctor"}
                </option>

                {doctors.map((doctor) => (

                  <option
                    key={doctor.id}
                    value={doctor.id}
                  >
                    {doctor.name}
                    {doctor.specialization
                      ? ` - ${doctor.specialization}`
                      : ""}
                  </option>

                ))}

              </select>

            </div>

          </div>

          {/* Diagnosis & Date */}
          <div className="form-row">

            <div className="form-group">

              <label>
                Diagnosis *
              </label>

              <input
                type="text"
                name="diagnosis"
                placeholder="Enter diagnosis"
                value={formData.diagnosis}
                onChange={handleChange}
                required
              />

            </div>

            <div className="form-group">

              <label>
                Record Date *
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* Symptoms */}
          <div className="form-group">

            <label>
              Symptoms *
            </label>

            <textarea
              name="symptoms"
              placeholder="Enter patient symptoms"
              value={formData.symptoms}
              onChange={handleChange}
              rows="4"
              required
            />

          </div>

          {/* Treatment */}
          <div className="form-group">

            <label>
              Treatment *
            </label>

            <textarea
              name="treatment"
              placeholder="Enter treatment details"
              value={formData.treatment}
              onChange={handleChange}
              rows="4"
              required
            />

          </div>

          {/* Prescription */}
          <div className="form-group">

            <label>
              Prescription *
            </label>

            <textarea
              name="prescription"
              placeholder="Enter medicines and dosage"
              value={formData.prescription}
              onChange={handleChange}
              rows="4"
              required
            />

          </div>

          {/* Notes */}
          <div className="form-group">

            <label>
              Additional Notes
            </label>

            <textarea
              name="notes"
              placeholder="Enter additional notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
            />

          </div>

          {/* Buttons */}
          <div className="form-actions">

            <button
              type="button"
              className="back-btn"
              onClick={() =>
                navigate("/medical-records")
              }
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-medical-record-btn"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : "Save Medical Record"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddMedicalRecord;