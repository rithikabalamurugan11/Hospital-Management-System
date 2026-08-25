import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./EditMedicalRecord.css";

function EditMedicalRecord() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [existingRecord, setExistingRecord] = useState(null);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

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

  // Load medical record, patients and doctors from backend
  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [recordResponse, patientsResponse, doctorsResponse] =
        await Promise.all([
          axios.get(
            `http://localhost:8080/api/medical-records/${id}`
          ),
          axios.get(
            "http://localhost:8080/api/patients"
          ),
          axios.get(
            "http://localhost:8080/api/doctors"
          ),
        ]);

      const record = recordResponse.data;

      setExistingRecord(record);
      setPatients(patientsResponse.data);
      setDoctors(doctorsResponse.data);

      setFormData({
        patientId: record.patientId || "",
        doctorId: record.doctorId || "",
        diagnosis: record.diagnosis || "",
        symptoms: record.symptoms || "",
        treatment: record.treatment || "",
        prescription: record.prescription || "",
        date: record.date || "",
        notes: record.notes || "",
      });
    } catch (error) {
      console.error(
        "Error loading medical record:",
        error
      );
      setError(true);
    } finally {
      setLoading(false);
    }
  };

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

    const updatedRecord = {
      ...existingRecord,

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

    try {
      await axios.put(
        `http://localhost:8080/api/medical-records/${id}`,
        updatedRecord
      );

      alert(
        "Medical record updated successfully!"
      );

      navigate("/medical-records");
    } catch (error) {
      console.error(
        "Error updating medical record:",
        error
      );

      alert(
        "Failed to update medical record. Please try again."
      );
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="edit-medical-record-page">
        <div className="record-not-found">
          <h2>Loading Medical Record...</h2>
          <p>
            Please wait while the record is loaded.
          </p>
        </div>
      </div>
    );
  }

  // Not found
  if (error || !existingRecord) {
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
          Record ID:{" "}
          <strong>{existingRecord.id}</strong>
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
                    {patient.name} (
                    P{String(patient.id).padStart(3, "0")}
                    )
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