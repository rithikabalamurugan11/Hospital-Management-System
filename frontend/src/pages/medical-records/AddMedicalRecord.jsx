import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddMedicalRecord.css";

function AddMedicalRecord() {
  const navigate = useNavigate();

  // Get patients from localStorage
  const patients =
    JSON.parse(localStorage.getItem("patients")) || [];

  // Get doctors from localStorage
  const doctors =
    JSON.parse(localStorage.getItem("doctors")) || [];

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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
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

    // Find selected patient
    const selectedPatient = patients.find(
      (patient) =>
        patient.id === formData.patientId
    );

    // Find selected doctor
    const selectedDoctor = doctors.find(
      (doctor) =>
        doctor.id === formData.doctorId
    );

    if (!selectedPatient) {
      alert("Selected patient not found.");
      return;
    }

    if (!selectedDoctor) {
      alert("Selected doctor not found.");
      return;
    }

    // Get existing medical records
    const savedRecords =
      JSON.parse(
        localStorage.getItem("medicalRecords")
      ) || [];

    // Generate new Medical Record ID
    const newId = `MR${String(
      savedRecords.length + 1
    ).padStart(3, "0")}`;

    // Create new record
    const newRecord = {
      id: newId,

      patient: selectedPatient.name,
      patientId: selectedPatient.id,

      doctor: selectedDoctor.name,
      doctorId: selectedDoctor.id,

      diagnosis: formData.diagnosis,
      symptoms: formData.symptoms,
      treatment: formData.treatment,
      prescription: formData.prescription,

      date: formData.date,

      notes: formData.notes,
    };

    // Save record
    const updatedRecords = [
      ...savedRecords,
      newRecord,
    ];

    localStorage.setItem(
      "medicalRecords",
      JSON.stringify(updatedRecords)
    );

    alert(
      "Medical record added successfully!"
    );

    navigate("/medical-records");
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
              >

                <option value="">
                  Select Patient
                </option>

                {patients.map((patient) => (

                  <option
                    key={patient.id}
                    value={patient.id}
                  >
                    {patient.name} ({patient.id})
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
              >

                <option value="">
                  Select Doctor
                </option>

                {doctors.map((doctor) => (

                  <option
                    key={doctor.id}
                    value={doctor.id}
                  >
                    {doctor.name} -{" "}
                    {doctor.specialization}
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
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-medical-record-btn"
            >
              Save Medical Record
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddMedicalRecord;