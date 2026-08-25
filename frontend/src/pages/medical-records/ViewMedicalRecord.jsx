import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./ViewMedicalRecord.css";

function ViewMedicalRecord() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Load medical record from Spring Boot / MySQL
  useEffect(() => {
    fetchMedicalRecord();
  }, [id]);

  const fetchMedicalRecord = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/medical-records/${id}`
      );

      setRecord(response.data);
    } catch (error) {
      console.error(
        "Error loading medical record:",
        error
      );

      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="view-medical-record-page">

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
  if (notFound || !record) {
    return (
      <div className="view-medical-record-page">

        <div className="record-not-found">

          <h2>Medical Record Not Found</h2>

          <p>
            The requested medical record does not exist.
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
    <div className="view-medical-record-page">

      {/* Header */}
      <div className="view-medical-record-header">

        <div>

          <h2>Medical Record</h2>

          <p>
            View complete patient medical information
          </p>

        </div>

        <div className="header-actions">

          <button
            className="edit-record-btn"
            onClick={() =>
              navigate(
                `/medical-records/edit/${record.id}`
              )
            }
          >
            ✏️ Edit Record
          </button>

          <button
            className="back-btn"
            onClick={() =>
              navigate("/medical-records")
            }
          >
            ← Back
          </button>

        </div>

      </div>

      {/* Record ID */}
      <div className="record-id-card">

        <div>

          <span>Medical Record ID</span>

          <strong>{record.id}</strong>

        </div>

        <div>

          <span>Record Date</span>

          <strong>{record.date}</strong>

        </div>

      </div>

      {/* Patient & Doctor */}
      <div className="view-record-grid">

        {/* Patient Information */}
        <div className="record-card">

          <div className="record-card-header">

            <h3>👤 Patient Information</h3>

          </div>

          <div className="record-person">

            <div className="large-avatar patient-avatar-view">
              {(record.patient || "?").charAt(0)}
            </div>

            <div>

              <h3>
                {record.patient || "Unknown Patient"}
              </h3>

              <p>
                Patient ID: {record.patientId}
              </p>

            </div>

          </div>

        </div>

        {/* Doctor Information */}
        <div className="record-card">

          <div className="record-card-header">

            <h3>👨‍⚕️ Doctor Information</h3>

          </div>

          <div className="record-person">

            <div className="large-avatar doctor-avatar-view">
              {(record.doctor || "?").charAt(0)}
            </div>

            <div>

              <h3>
                {record.doctor || "Unknown Doctor"}
              </h3>

              <p>
                Doctor ID: {record.doctorId}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Diagnosis */}
      <div className="record-card">

        <div className="record-card-header">

          <h3>🩺 Diagnosis</h3>

        </div>

        <div className="record-content">

          <strong>
            {record.diagnosis || "No diagnosis recorded."}
          </strong>

        </div>

      </div>

      {/* Symptoms */}
      <div className="record-card">

        <div className="record-card-header">

          <h3>🔍 Symptoms</h3>

        </div>

        <div className="record-content">

          <p>
            {record.symptoms ||
              "No symptoms recorded."}
          </p>

        </div>

      </div>

      {/* Treatment */}
      <div className="record-card">

        <div className="record-card-header">

          <h3>💊 Treatment</h3>

        </div>

        <div className="record-content">

          <p>
            {record.treatment ||
              "No treatment recorded."}
          </p>

        </div>

      </div>

      {/* Prescription */}
      <div className="record-card">

        <div className="record-card-header">

          <h3>💉 Prescription</h3>

        </div>

        <div className="record-content">

          <p>
            {record.prescription ||
              "No prescription recorded."}
          </p>

        </div>

      </div>

      {/* Notes */}
      <div className="record-card">

        <div className="record-card-header">

          <h3>📝 Additional Notes</h3>

        </div>

        <div className="record-content">

          <p>
            {record.notes ||
              "No additional notes available."}
          </p>

        </div>

      </div>

      {/* Bottom Buttons */}
      <div className="bottom-actions">

        <button
          className="back-btn"
          onClick={() =>
            navigate("/medical-records")
          }
        >
          ← Back to Medical Records
        </button>

        <button
          className="edit-record-btn"
          onClick={() =>
            navigate(
              `/medical-records/edit/${record.id}`
            )
          }
        >
          ✏️ Edit Record
        </button>

      </div>

    </div>
  );
}

export default ViewMedicalRecord;