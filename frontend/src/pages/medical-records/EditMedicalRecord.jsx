import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditMedicalRecord.css";

function EditMedicalRecord() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Get patients and doctors
  const patients =
    JSON.parse(localStorage.getItem("patients")) || [];

  const doctors =
    JSON.parse(localStorage.getItem("doctors")) || [];

  // Get medical records
  const medicalRecords =
    JSON.parse(
      localStorage.getItem("medicalRecords")
    ) || [];

  // Find selected record
  const existingRecord = medicalRecords.find(
    (record) => record.id === id
  );

  // If record doesn't exist
  if (!existingRecord) {
    return (
      <div className="edit-medical-record-page">

        <div className="record-not-found">

          <h2>Medical Record Not Found</h2>

          <p>
            The medical record you are trying to edit
            does not exist.
          </p>

          <button
            className="back-btn"
            onClick={() =>
              navigate("/medical-records")
            }
          >
            ← Back to Medical Records
          </button>

        </div>

      </div>
    );
  }

  return (
    <EditForm
      existingRecord={existingRecord}
      medicalRecords={medicalRecords}
      patients={patients}
      doctors={doctors}
      navigate={navigate}
    />
  );
}

function EditForm({
  existingRecord,
  medicalRecords,
  patients,
  doctors,
  navigate,
}) {
  const [formData, setFormData] = useState({
    patientId: existingRecord.patientId || "",
    doctorId: existingRecord.doctorId || "",
    diagnosis: existingRecord.diagnosis || "",
    symptoms: existingRecord.symptoms || "",
    treatment: existingRecord.treatment || "",
    prescription: existingRecord.prescription || "",
    date: existingRecord.date || "",
    notes: existingRecord.notes || "",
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

    // Required field validation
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

    // Find patient
    const selectedPatient = patients.find(
      (patient) =>
        patient.id === formData.patientId
    );

    // Find doctor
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

    // Updated record
    const updatedRecord = {
      id: existingRecord.id,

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

    // Replace old record
    const updatedRecords = medicalRecords.map(
      (record) =>
        record.id === existingRecord.id
          ? updatedRecord
          : record
    );

    // Save
    localStorage.setItem(
      "medicalRecords",
      JSON.stringify(updatedRecords)
    );

    alert(
      "Medical record updated successfully!"
    );

    navigate("/medical-records");
  };

  return (
    <div className="edit-medical-record-page">

      {/* Header */}
      <div className="edit-medical-record-header">

        <div>
          <h2>Edit Medical Record</h2>

          <p>
            Update patient medical information
          </p>
        </div>

        <div className="record-id">
          Record ID: <strong>{existingRecord.id}</strong>
        </div>

      </div>

      {/* Form */}
      <div className="edit-medical-record-card">

        <form onSubmit={handleSubmit}>

          {/* Patient & Doctor */}
          <div className="form-row">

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
              className="update-medical-record-btn"
            >
              Update Medical Record
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditMedicalRecord;